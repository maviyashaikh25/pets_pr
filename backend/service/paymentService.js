/* eslint-env node */
const express = require("express");
require('dotenv').config();
const {
  StandardCheckoutClient,
  Env,
  StandardCheckoutPayRequest
} = require("pg-sdk-node");

const db = require("../db");
const pool = require("../db");

const app = express();
app.use(express.json());

const phonepeConfig = {
  clientId: process.env.PHONEPE_CLIENT_ID,
  clientSecret: process.env.PHONEPE_CLIENT_SECRET,
  clientVersion: parseInt(process.env.PHONEPE_CLIENT_VERSION, 10),
};

// Only initialize in production to avoid localhost errors
let client = null;
if (process.env.NODE_ENV === 'production') {
  client = StandardCheckoutClient.getInstance(
    phonepeConfig.clientId,
    phonepeConfig.clientSecret,
    phonepeConfig.clientVersion,
    Env.PRODUCTION
  );
} else {
  console.log('PhonePe payment client disabled in development mode');
}

app.post("/create-order", async (req, res) => {
  const { amount, planName, payerType, userId } = req.body;

  if (!payerType || !userId) {
    return res.status(400).json({ success: false, message: "Missing payer type or user ID" });
  }

  // Check if client is initialized
  if (!client) {
    return res.status(503).json({
      success: false,
      message: "Payment service not available in development mode"
    });
  }

  const frontendDomain = process.env.FRONTEND_DOMAIN || process.env.FRONTENT_DOMAIN || "";

  try {
    const merchantOrderId = `WZ-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const amountInPaise = amount * 100;
    const redirectUrl = `${frontendDomain}/payment-success?transactionId=${merchantOrderId}`;

    const request = StandardCheckoutPayRequest.builder()
      .merchantOrderId(merchantOrderId)
      .amount(amountInPaise)
      .redirectUrl(redirectUrl)
      .build();

    const response = await client.pay(request);

    // Expiry date = +30 days
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 30);
    const expiryStr = expiryDate.toISOString().split("T")[0];

    const insertQuery = `
      INSERT INTO transactions (
        merchantTransactionId, amount, status, payer_type,
        user_id, plan_name, expiry_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      insertQuery,
      [merchantOrderId, amount, "PENDING", payerType, userId, planName, expiryStr],
      (err) => {
        if (err) {
          console.error("Failed to save transaction to DB:", err);
          return res.status(500).json({
            success: false,
            message: "Failed to save transaction to database",
          });
        }

        return res.status(200).json({
          success: true,
          data: {
            merchantOrderId,
            paymentUrl: response.redirectUrl,
          },
        });
      }
    );
  } catch (err) {
    console.error("Payment initiation failed:", err);
    return res.status(500).json({
      success: false,
      message: "PhonePe SDK order creation failed",
      error: err.message || err,
    });
  }
});

// getting the transaction details by transaction ID
app.get("/get-transaction", (req, res) => {
  const { transactionId } = req.query;

  if (!transactionId) {
    return res.status(400).json({
      success: false,
      message: "Missing transaction ID",
    });
  }

  const selectQuery = `SELECT * FROM transactions WHERE merchantTransactionId = ?`;

  db.query(selectQuery, [transactionId], (err, results) => {
    if (err) {
      console.error("Error fetching transaction:", err);
      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    return res.status(200).json({
      success: true,
      transaction: results[0],
    });
  });
});

app.get("/verify-transaction", async (req, res) => {
  const { transactionId } = req.query;

  if (!transactionId) {
    return res.status(400).json({ success: false, message: "Missing transaction ID" });
  }

  // Check if client is initialized
  if (!client) {
    return res.status(503).json({
      success: false,
      message: "Payment service not available in development mode"
    });
  }

  try {
    const response = await client.getOrderStatus(transactionId);
    const state = response?.state || 'UNKNOWN';

    console.log("Order status response:", response);

    const status = state === 'COMPLETED' ? 'SUCCESS' :
                   state === 'FAILED' ? 'FAILED' : 'PENDING';

    await pool.promise().query(
      'UPDATE transactions SET status = ? WHERE merchantTransactionId = ?',
      [status, transactionId]
    );

    return res.status(200).json({
      success: true,
      status,
    });

  } catch (error) {
    console.error("Error verifying transaction:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to verify transaction",
      error: error.message || error,
    });
  }
});

// get transactions for a user in dashboard
app.get("/get-transactions", (req, res) => {
  const { userId, payerType } = req.query;

  if (!userId || !payerType) {
    return res.status(400).json({
      success: false,
      message: "Missing userId or payerType",
    });
  }

  const selectQuery = `SELECT * FROM transactions WHERE user_id = ? AND payer_type = ?`;

  db.query(selectQuery, [userId, payerType], (err, results) => {
    if (err) {
      console.error("Error fetching transactions:", err);
      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    return res.status(200).json({
      success: true,
      data: results,
    });
  });
});

// get all transactions (admin use only)
app.get("/get-all-transactions", (req, res) => {
  const selectQuery = `SELECT * FROM transactions ORDER BY created_at DESC`;

  db.query(selectQuery, (err, results) => {
    if (err) {
      console.error("Error fetching all transactions:", err);
      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    return res.status(200).json({
      success: true,
      data: results,
    });
  });
});

// Uncomment below when you need PDF invoice generation
// const PDFDocument = require('pdfkit');
// const moment = require('moment');
//
// app.get('/download-invoice', (req, res) => {
//   const { transactionId } = req.query;
//
//   if (!transactionId) {
//     return res.status(400).json({ success: false, message: "Transaction ID is required" });
//   }
//
//   const selectQuery = `SELECT * FROM transactions WHERE merchantTransactionId = ?`;
//
//   db.query(selectQuery, [transactionId], (err, results) => {
//     if (err || results.length === 0) {
//       return res.status(500).json({ success: false, message: "Error fetching transaction" });
//     }
//
//     const txn = results[0];
//     const doc = new PDFDocument();
//
//     res.setHeader('Content-Disposition', `attachment; filename=Invoice_${txn.merchantTransactionId}.pdf`);
//     res.setHeader('Content-Type', 'application/pdf');
//
//     doc.pipe(res);
//
//     doc.fontSize(20).text('Invoice', { align: 'center' });
//     doc.moveDown();
//
//     doc.fontSize(12).text(`Invoice ID: ${txn.merchantTransactionId}`);
//     doc.text(`Plan: ${txn.plan_name}`);
//     doc.text(`Amount Paid: ₹${txn.amount}`);
//     doc.text(`Status: ${txn.status}`);
//     doc.text(`Date: ${moment(txn.created_at).format('Do MMM YYYY, h:mm A')}`);
//     doc.text(`Expires: ${moment(txn.created_at).add(30, 'days').format('Do MMM YYYY')}`);
//     doc.text(`Vendor ID: ${txn.user_id}`);
//
//     doc.end();
//   });
// });

// Payment callback handler
// app.post("/callback", (req, res) => {
//   try {
//     const { response } = req.body
//
//     if (!response) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid callback data",
//       })
//     }
//
//     // Decode the response
//     const decodedResponse = Buffer.from(response, "base64").toString("utf-8")
//     const paymentData = JSON.parse(decodedResponse)
//
//     const merchantTransactionId = paymentData.data.merchantTransactionId
//     const status = paymentData.success ? "SUCCESS" : "FAILED"
//
//     // Update payment status in database
//     const updateQuery = `
//       UPDATE payment_orders 
//       SET status = ?, phonepe_transaction_id = ?, response_data = ?, updated_at = NOW()
//       WHERE merchant_transaction_id = ?
//     `
//
//     db.query(
//       updateQuery,
//       [status, paymentData.data.transactionId || null, JSON.stringify(paymentData), merchantTransactionId],
//       (err, result) => {
//         if (err) {
//           console.error("Database update error:", err)
//         }
//       },
//     )
//
//     res.json({ success: true })
//   } catch (error) {
//     console.error("Callback processing error:", error)
//     res.status(500).json({
//       success: false,
//       message: "Callback processing failed",
//     })
//   }
// })

// Get payment history for a user
// app.get("/history/:userEmail", (req, res) => {
//   try {
//     const { userEmail } = req.params
//
//     const query = `
//       SELECT 
//         merchant_transaction_id,
//         plan_name,
//         amount,
//         status,
//         created_at,
//         updated_at
//       FROM payment_orders 
//       WHERE user_email = ? 
//       ORDER BY created_at DESC
//     `
//
//     db.query(query, [userEmail], (err, results) => {
//       if (err) {
//         return res.status(500).json({
//           success: false,
//           message: "Database error",
//         })
//       }
//
//       res.json({
//         success: true,
//         data: results,
//       })
//     })
//   } catch (error) {
//     console.error("Payment history error:", error)
//     res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     })
//   }
// })

module.exports = app;
