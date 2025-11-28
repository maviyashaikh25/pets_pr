import CallToActions from "@/components/common/CallToActions"
import Header1 from "@/components/header/header-1"
import DefaultFooter from "@/components/footer/default"
import MainFilterSearchBox from "@/components/hotel-list/vendor-listing/MainFilterSearchBox"
import TopHeaderFilter from "@/components/hotel-list/vendor-listing/TopHeaderFilter"
import HotelProperties from "@/components/hotel-list/vendor-listing/HotelProperties"
import Pagination from "@/components/hotel-list/common/Pagination"
import Sidebar from "@/components/hotel-list/vendor-listing/Sidebar"
import MetaComponent from "@/components/common/MetaComponent"
import axios from "axios"
import { api } from "@/utils/apiProvider"
import { useLocation, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { debounce, urlSearchParamsToObject } from "@/utils/DOMUtils"
import { reverseGeocode, STORAGE_COORDS } from "@/utils/geolocation"
import MobileBottomTab from "@/components/home/home-1/MobileBottomTab"
import WedeazzyManagedFeatures from "@/components/hotel-list/vendor-listing/WedeazzyManagedFeatures"
import { useRef } from "react";

const VendorsListing = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const queryParams = new URLSearchParams(location.search)
  const [vendors, setVendors] = useState(null)
  const [error, setError] = useState("")
  const [cities, setCities] = useState([])
  const [selectedCity, setSelectedCity] = useState(null)
  const [regions, setRegions] = useState([])
  const [selectedRegion, setselectedRegion] = useState(null)
  const [categoryVendor, setCategoryVendor] = useState(null)
  const [services, setServices] = useState([])
  const [selectedService, setSelectedService] = useState("")
  const [sidebarRegions, setSidebarRegions] = useState([])
  const [defaultCitySet, setDefaultCitySet] = useState(false)
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef(null);
  
  // Claim-related states
  const [claims, setClaims] = useState([]);
  const [filteredClaims, setFilteredClaims] = useState([]);
  const [claimsLoading, setClaimsLoading] = useState(true);
  const [claimedOnlyView, setClaimedOnlyView] = useState(false);
  const [claimedVendors, setClaimedVendors] = useState(null); 
  const [isTopPicksActive, setIsTopPicksActive] = useState(false);
  
  const [searchParams, setSearchParams] = useState({
    ...{
      vendor_name: "",
      city_name: "",
      region_name: "",
      vendor_service: "",
      vendor_rate: { min: 1000, max: 90000 },
      page: 1,
      limit: 6,
      vendor_services: [], // For multi-select services
    },
    ...urlSearchParamsToObject(queryParams),
  })
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const onFilterChange = (value, name) => {
    debounce(() => {
      setSearchParams((prev) => ({
        ...prev,
        [name]: value,
      }))
    }, 1000)(value)
  }

  const fetchSidebarRegions = async (city) => {
    if (!city || !city.city_id) {
      console.warn("Invalid city passed to fetchSidebarRegions:", city)
      return
    }
    try {
      const response = await axios.get(`${api}/api/region/get-regions`)
      if (response.data.success) {
        const filteredRegions = response.data.results.filter((region) => region.city_id === city.city_id)
        setSidebarRegions(
          filteredRegions.map((region) => ({
            name: region.region_name,
            count: region.vendor_count || 0,
          })),
        )
      } else {
        setSidebarRegions([])
      }
    } catch (err) {
      console.error("Failed to fetch sidebar regions", err)
      setSidebarRegions([])
    }
  }

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${api}/api/city/get-city`)
      if (response.data.success) {
        setCities(response.data.results)
      }
    } catch (error) {
      console.log("failed to fetch the user")
      console.error(error)
    }
  }

  const fetchService = async () => {
    try {
      const response = await axios.get(`${api}/api/service/get-services`)
      if (response.data.success) {
        setServices(response.data.results)
      }
    } catch (error) {
      console.log("failed to fetch the user")
      console.error(error)
    }
  }

  const fetchRegions = async (city_id) => {
    if (city_id !== undefined && city_id !== "") {
      try {
        const response = await axios.get(`${api}/api/region/get-regions-by-city-id/${city_id}`)
        if (response.data.success) {
          setRegions(response.data.results)
        }
      } catch (error) {
        console.log("failed to fetch the user")
        console.error(error)
      }
    }
  }

  const handleServiceDropDownChange = (service) => {
    const { service_name } = service
    let new_vendor_services = []
    if (searchParams.vendor_services.includes(service_name)) {
      new_vendor_services = searchParams.vendor_services.filter((serviceName) => {
        return serviceName !== service_name
      })
    } else {
      new_vendor_services = searchParams.vendor_services
      new_vendor_services.push(service_name)
    }
    setSearchParams((prev) => ({
      ...prev,
      vendor_services: new_vendor_services,
    }))
  }

  const handleCityChange = async (selectedCity) => {
    await fetchRegions(selectedCity.city_id)
    await fetchSidebarRegions(selectedCity)
    const city_name = selectedCity.city_name || ""
    const region_name = ""
    setSearchParams((prev) => ({
      ...prev,
      city_name: city_name,
      region_name: region_name,
    }))
    const queryParams = new URLSearchParams({
      city_name,
      region_name,
    }).toString()
    navigate(`?${queryParams}`)
  }

  const fetchVendors = async () => {
    try {
      setLoadingMore(true);
      const { city_name, region_name, vendor_service } = searchParams;
      const page = currentPage;
      const limit = searchParams.limit || 9;

      const response = await axios.get(`${api}/api/vendor/search-vendors`, {
        params: {
          city_name,
          region_name,
          vendor_service,
          page,
          limit,
          vendor_rate: { min: 100, max: 90000 },
        },
      });

      const newResults = response.data.data || [];

      setVendors((prev) => ({
        results:
          page === 1 || !prev?.results
            ? newResults
            : [...prev.results, ...newResults],
        pagination: {
          totalPages: response.data.totalPages,
          limit: response.data.limit,
        },
        region_name: response.data.region_name,
      }));

      setHasMore(page < (response.data.totalPages || 1));
      setCategoryVendor((prev) =>
        page === 1 ? newResults : [...(prev || []), ...newResults]
      );
    } catch (err) {
      console.error("❌ Error fetching vendors:", err);
      setError("Failed to load vendors.");
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, [
    searchParams.city_name,
    searchParams.region_name,
    searchParams.vendor_service,
    currentPage, 
  ]);

  const fetchClaims = async () => {
    setClaimsLoading(true);
    try {
      const response = await axios.get(`${api}/api/claim/claims`);
      if (response.data.success) {
        const allClaims = response.data.claims;
        const approvedClaims = allClaims.filter(c => c.claim_status === "Approved");

        const latestClaimsMap = {};
        for (const claim of approvedClaims) {
          const name = claim.venue_or_vendor_name;
          latestClaimsMap[name] = claim;
        }

        const latestClaims = Object.values(latestClaimsMap);
        console.log("Approved claims: ", latestClaims);

        setClaims(approvedClaims);
        setFilteredClaims(latestClaims);
      }
    } catch (err) {
      console.error("Failed to fetch claims", err);
    } finally {
      setClaimsLoading(false);
    }
  };

  useEffect(() => {
    fetchClaims();
  }, []);

  const handleTopPicksClick = () => {
    if (!vendors?.results || filteredClaims.length === 0) {
      console.log("no vendors or claims available");
      return;
    }

    if (isTopPicksActive) {
      // Turn OFF top picks → revert to full vendor list
      setClaimedOnlyView(false);
      setIsTopPicksActive(false);
    } else {
      // Turn ON top picks → filter claimed vendors
      const approvedVendorNames = filteredClaims.map(c => c.venue_or_vendor_name);
      console.log("Approved vendor names: ", approvedVendorNames);

      const filtered = vendors.results.filter((vendor) =>
        approvedVendorNames.includes(vendor.vendor_name)
      );

      setClaimedVendors({
        results: filtered,
        pagination: {
          totalPages: 1,
          limit: filtered.length,
        },
        totalResults: filtered.length,
      });
      setClaimedOnlyView(true);
      setIsTopPicksActive(true);
    }
  };

  const handleSearchMainFilterSearch = (selectedCity, selectedRegion, selectedService) => {
    const city_name = selectedCity?.city_name || "";
    const region_name = selectedRegion?.region_name || "";
    const vendor_service = selectedService || "";

    const queryParams = new URLSearchParams();
    if (city_name) queryParams.set("city_name", city_name);
    if (region_name) queryParams.set("region_name", region_name);
    if (vendor_service) queryParams.set("vendor_service", vendor_service);

    queryParams.delete("vendor_rate[min]");
    queryParams.delete("vendor_rate[max]");

    setCurrentPage(1);

    setSearchParams({
      city_name,
      region_name,
      vendor_service,
      page: 1,
      limit: 9,
      vendor_services: [], 
    });

    navigate(`?${queryParams.toString()}`);
  };

  useEffect(() => {
    fetchRegions(selectedCity?.city_id)
  }, [selectedCity])

  useEffect(() => {
    fetchCities()
    fetchService()
  }, [])

  useEffect(() => {
    const onLocationChanged = async () => {
      const coordsRaw = localStorage.getItem(STORAGE_COORDS)
      if (!coordsRaw) return
      const coords = JSON.parse(coordsRaw)
      const { city } = await reverseGeocode(coords.lat, coords.lon)
      if (city) {
        const matchedCity = cities.find((c) => c.city_name.toLowerCase() === city.toLowerCase())
        if (matchedCity) {
          await fetchRegions(matchedCity.city_id)
          await fetchSidebarRegions(matchedCity)
          setSelectedCity(matchedCity)
          setSearchParams((prev) => ({ ...prev, city_name: matchedCity.city_name }))
          setDefaultCitySet(true)
        } else {
          setSearchParams((prev) => ({ ...prev, city_name: city }))
        }
      }
    }
    window.addEventListener('wedeazzy:location-changed', onLocationChanged)
    return () => window.removeEventListener('wedeazzy:location-changed', onLocationChanged)
  }, [cities])

  // Once we have cities list, try mapping reverse geocoded city name to a known city
  useEffect(() => {
    (async () => {
      const coordsRaw = localStorage.getItem(STORAGE_COORDS)
      if (!coordsRaw || !cities || cities.length === 0 || defaultCitySet) return
      try {
        const coords = JSON.parse(coordsRaw)
        const { city } = await reverseGeocode(coords.lat, coords.lon)
        if (city) {
          const matchedCity = cities.find((c) => {
            const cityLower = city.toLowerCase();
            const cNameLower = (c.city_name || "").toLowerCase();
            return cNameLower === cityLower || cityLower.includes(cNameLower) || cNameLower.includes(cityLower)
          })
          if (matchedCity) {
            await fetchRegions(matchedCity.city_id)
            await fetchSidebarRegions(matchedCity)
            setSelectedCity(matchedCity)
            setSearchParams((prev) => ({ ...prev, city_name: matchedCity.city_name }))
            setDefaultCitySet(true)
          } else {
            // If local city not found, still set searchParams city_name
            setSearchParams((prev) => ({ ...prev, city_name: city }))
          }
        }
      } catch (err) {
        console.error("Failed reverse geocoding initial city", err)
      }
    })()
  }, [cities])

  useEffect(() => {
    const params = urlSearchParamsToObject(queryParams)
    setSearchParams((prev) => ({ ...prev, ...params }))
    if (cities.length > 0 && !defaultCitySet) {
      if (params.city_id) {
        const matchedCity = cities.find((city) => city.city_id == params.city_id)
        if (matchedCity) {
          fetchRegions(matchedCity.city_id)
          fetchSidebarRegions(matchedCity)
          setSelectedCity(matchedCity)
          setDefaultCitySet(true)
        }
      } else {
        const mumbai = cities.find((city) => city.city_name.toLowerCase() === "mumbai")
        if (mumbai) {
          setSelectedCity(mumbai)
          fetchRegions(mumbai.city_id)
          fetchSidebarRegions(mumbai)
          setDefaultCitySet(true)
        }
      }
    }
  }, [cities, location.search])

  useEffect(() => {
    const params = urlSearchParamsToObject(queryParams)
    setSearchParams((prev) => ({ ...prev, ...params }))
    if (params.city_name && params.city_id) {
      setSelectedCity({ city_name: params.city_name, city_id: params.city_id })
    }
    if (params.region_name && params.region_id) {
      setselectedRegion({
        region_name: params.region_name,
        region_id: params.region_id,
      })
    }
    if (params.vendor_service) {
      setSelectedService(params.vendor_service)
    }
  }, [location.search, cities])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore) {
          const nextPage = currentPage + 1;
          setCurrentPage(nextPage);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 1.0,
      }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [loaderRef, hasMore, currentPage, loadingMore]);

  useEffect(() => {
    const city = selectedCity?.city_name || searchParams.city_name || "";
    const service = selectedService || searchParams.vendor_service || "";

    let title = "Vendors | Pets24x7 - Your One-Stop Pet Shop Directory.";
    let description = "Discover top wedding vendors to make your dream wedding come true.";

    if (city && service) {
      title = `${service} in ${city} | WedEazzy`;
      description = `Explore the best ${service.toLowerCase()} vendors in ${city} for your wedding.`;
    } else if (city) {
      title = `Vendors in ${city} | WedEazzy`;
      description = `Explore top wedding vendors in ${city} to plan your perfect event.`;
    } else if (service) {
      title = `${service} Vendors | WedEazzy`;
      description = `Find top-rated ${service.toLowerCase()} vendors across India.`;
    }

    document.title = title;

    // Description meta tag
    const updateMetaTag = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    updateMetaTag("description", description);
  }, [selectedCity, selectedService, searchParams]);

  return (
    <>
      <div className="header-margin"></div>
      <Header1 staticHeader={true} />

      <section className="pt-10 pb-5">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="text-center mb-20">
                <h1 className="text-30 fw-600  text-blue-1 font-dancing-script">Find Your Pet Service</h1>
              </div>
              <MainFilterSearchBox
                categoryVendor={categoryVendor}
                selectedService={selectedService}
                setSelectedService={setSelectedService}
                setSelectedCity={setSelectedCity}
                selectedCity={selectedCity}
                selectedRegion={selectedRegion}
                setselectedRegion={setselectedRegion}
                searchParams={searchParams}
                cities={cities}
                regions={regions}
                services={services}
                handleSearchMainFilterSearch={handleSearchMainFilterSearch}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="layout-pt-sm layout-pb-sm">
        <div className="container">
          <div className="row y-gap-30">
            <div className="col-12">
              <TopHeaderFilter
                vendors={vendors?.results}
                totalResult={vendors?.pagination?.totalPages * vendors?.pagination?.limit || 0}
                regionName={vendors?.region_name}
                onShowTopPicks={handleTopPicksClick}
                claimsLoading={claimsLoading}
                isTopPicksActive={isTopPicksActive}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: isMobile ? "column" : "row",
                  gap: "30px",
                  marginTop: "30px",
                }}
              >
                {/* Sidebar on the left */}
                <div
                  style={{
                    flex: isMobile ? "unset" : "0 0 25%",
                    maxWidth: isMobile ? "100%" : "25%",
                  }}
                >
                  <Sidebar
                    onFilterChange={onFilterChange}
                    searchParams={searchParams}
                    services={services}
                    handleServiceDropDownChange={handleServiceDropDownChange}
                    sidebarRegions={sidebarRegions}
                  />
                  <WedeazzyManagedFeatures/>
                </div>
                {/* Listings on the right */}
                <div
                  style={{
                    flex: isMobile ? "unset" : "1",
                    maxWidth: isMobile ? "100%" : "75%",
                  }}
                >
                  <div className="vendor-cards row y-gap-10">
                    <HotelProperties 
                      vendors={claimedOnlyView ? claimedVendors?.results : vendors?.results} 
                      categoryVendor={categoryVendor} 
                      filteredClaims={filteredClaims}
                      claimedOnlyView={claimedOnlyView}
                    />
                  </div>
                  {loadingMore && <p className="text-center mt-3">Loading more pets services...</p>}
                  <div ref={loaderRef}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CallToActions />
      <DefaultFooter footerType={"vendor"} />
      {isMobile && <MobileBottomTab />}
    </>
  )
}

export default VendorsListing