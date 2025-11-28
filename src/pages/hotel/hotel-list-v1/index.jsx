import CallToActions from "@/components/common/CallToActions";
import Header1 from "@/components/header/header-1";
import DefaultFooter from "@/components/footer/default";
import MainFilterSearchBox from "@/components/hotel-list/hotel-list-v1/MainFilterSearchBox";
import TopHeaderFilter from "@/components/hotel-list/hotel-list-v1/TopHeaderFilter";
import HotelProperties from "@/components/hotel-list/hotel-list-v1/HotelProperties";
import Pagination from "@/components/hotel-list/common/Pagination";
import Sidebar from "@/components/hotel-list/hotel-list-v1/Sidebar";
import WedeazzyManagedFeatures from "@/components/hotel-list/hotel-list-v1/WedeazzyManagedFeatures ";
import { useRef } from "react";

import MetaComponent from "@/components/common/MetaComponent";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  debounce,
  objectToQueryString,
  urlSearchParamsToObject,
} from "@/utils/DOMUtils";
import { reverseGeocode, STORAGE_COORDS } from "@/utils/geolocation";
import MobileBottomTab from "@/components/home/home-1/MobileBottomTab";


const HotelListPage1 = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const loaderRef = useRef(null);

  let regionChanged = "";

  const [venues, setVenues] = useState({ data: [], totalPages: 0 });
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");

  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [regions, setRegions] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [claims, setClaims] = useState([]);
  const [filteredClaims, setFilteredClaims] = useState([]);
  const [claimsLoading, setClaimsLoading] = useState(true);
  const [claimedOnlyView, setClaimedOnlyView] = useState(false);
  const [claimedVenues, setClaimedVenues] = useState(null); 
  const [isTopPicksActive, setIsTopPicksActive] = useState(false); 
  const [sidebarRegions, setSidebarRegions] = useState([]);
  const [defaultCitySet, setDefaultCitySet] = useState(false);

const [searchParams, setSearchParams] = useState({});

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

useEffect(() => {
  const title = selectedCity
    ? `Venues in ${selectedCity.city_name} | Pets24x7 - Your One-Stop Pet Shop Directory.`
    : "Venue | Pets24x7 - Your One-Stop Pet Shop Directory.";

  const description = selectedCity
    ? `Explore top-rated wedding venues and vendor services in ${selectedCity.city_name}. Compare reviews, offers, and more only on WedEazzy.`
    : "Pets24x7 - Your One-Stop Pet Shop Directory.";

  const ogTitle = selectedCity
    ? `Best Venues in ${selectedCity.city_name}`
    : "Best Wedding Venues in India";

  const ogDesc = selectedCity
    ? `Top-rated venues with genuine reviews and premium services in ${selectedCity.city_name}.`
    : "Explore the best wedding venues and vendors in India with WedEazzy.";

  document.title = title;

  const setMeta = (property, content) => {
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("property", property);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  };

  const setNamedMeta = (name, content) => {
    let tag = document.querySelector(`meta[name="${name}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", name);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  };

  setNamedMeta("description", description);
  setMeta("og:title", ogTitle);
  setMeta("og:description", ogDesc);
  setMeta("og:image", "/images/vendor-banner.jpg");
}, [selectedCity]);


  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const onFilterChange = (value, name) => {
    debounce(() => {
      setSearchParams((prev) => ({
        ...prev,
        [name]: value,
      }));
    }, 1000)(value);
  };

const fetchSidebarRegions = async (city) => {
  if (!city || !city.city_id) {
    console.warn("Invalid city passed to fetchSidebarRegions:", city);
    return;
  }

  try {
    const response = await axios.get(`${api}/api/region/get-regions`);
    if (response.data.success) {
      const filteredRegions = response.data.results.filter(
        (region) => region.city_id === city.city_id
      );

      setSidebarRegions(
        filteredRegions.map((region) => ({
          name: region.region_name,
          count: region.venue_count || 0,
        }))
      );
    } else {
      setSidebarRegions([]);
    }
  } catch (err) {
    console.error("Failed to fetch sidebar regions", err);
    setSidebarRegions([]);
  }
};

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${api}/api/city/get-city`);
      if (response.data.success) {
        setCities(response.data.results);
      }
    } catch (error) {
      console.log("failed to fetch the user");
      console.error(error);
    }
  };

const fetchRegions = async (city_id) => {
  if (city_id !== undefined && city_id !== "") {
    try {
      const response = await axios.get(
        `${api}/api/region/get-regions-by-city-id/${city_id}`
      );
      console.log(response.data);

      if (response.data.success) {
        setRegions(response.data.results);

        regionChanged = "";

        response.data.results.forEach((e) => {
          if (e.region_name === searchParams.region_name) {
            regionChanged = searchParams.region_name;
          }
        });

        console.log("Region changed to:", regionChanged);
      }
    } catch (error) {
      console.log("failed to fetch regions");
      setRegions([]);
      regionChanged = "";
      console.error(error);
    }
  }
};

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${api}/api/categories/get-categories`);
      if (response.data.success) {
        setAllCategories(response.data.results);
      }
    } catch (error) {
      console.log("failed to fetch the user");
      console.error(error);
    }
  };

  const fetchVenues = async (params = searchParams, page = 1, append = false) => {
    try {
      setLoadingMore(true);
      const response = await axios.get(`${api}/api/venue/search-venues`, {
        params: { ...params, page },
      });

      if (append) {
        setVenues(prev => ({
          ...response.data,
          data: [...(prev?.data || []), ...(response.data?.data || [])],
        }));
      } else {
        setVenues(response.data);
      }

      setHasMore(page < (response.data.totalPages || 0));
      setError("");
    } catch (err) {
      setError(err.response ? err.response.data.message : "Error fetching venues");
    } finally {
      setLoadingMore(false);
    }
  };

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
  if (!venues?.data || filteredClaims.length === 0) {
    console.log("no venues or claims available");
    return;
  }

  if (isTopPicksActive) {
    // Turn OFF top picks → revert to full venue list
    setClaimedOnlyView(false);
    setIsTopPicksActive(false);
  } else {
    // Turn ON top picks → filter claimed venues
    const approvedVenueNames = filteredClaims.map(c => c.venue_or_vendor_name);
    console.log("Approved venue names: ", approvedVenueNames);

    const filtered = venues.data.filter((venue) =>
      approvedVenueNames.includes(venue.venue_name)
    );

    setClaimedVenues({
      ...venues,
      data: filtered,
      totalResults: filtered.length,
      totalPages: 1,
    });
    setClaimedOnlyView(true);
    setIsTopPicksActive(true);
  }
};

  const handleCategoryDropDownChange = (category) => {
    const { category_name } = category;
    let new_venue_categories = [];
    if (searchParams.venue_categories.includes(category_name)) {
      new_venue_categories = searchParams.venue_categories.filter(
        (category) => {
          return category !== category_name;
        }
      );
    } else {
      new_venue_categories = searchParams.venue_categories;
      new_venue_categories.push(category_name);
    }
    setSearchParams((prev) => ({
      ...prev,
      venue_categories: new_venue_categories,
    }));
  };

const handleCityChange = async (selectedCity) => {
  await fetchRegions(selectedCity.city_id);
 await fetchSidebarRegions(selectedCity);

  const city_name = selectedCity.city_name || "";
  let region_name = regionChanged || "";

  setSearchParams((prev) => ({
    ...prev,
    city_name: city_name,
    region_name: region_name,
  }));

  const queryParams = new URLSearchParams({
    city_name,
    region_name,
  }).toString();
  navigate(`?${queryParams}`);
};

  const handleSearchMainFilterSearch = (selectedCity, selectedRegion) => {
    const city_name = selectedCity.city_name || "";
    const region_name = selectedRegion.region_name || "";

    setSearchParams((prev) => ({
      ...prev,
      city_name: city_name,
      region_name: region_name,
    }));

    const queryParams = new URLSearchParams({
      city_name,
      region_name,
    }).toString();
    navigate(`?${queryParams}`);
  };

  useEffect(() => {
    fetchRegions(selectedCity?.city_id);
  }, [selectedCity]);

useEffect(() => {
  const queryString = objectToQueryString(searchParams);
  navigate(`?${queryString}`);

  // Reset for new search
  setVenues({ data: [], totalPages: 0 });
  setCurrentPage(1);
  setHasMore(true);

  // Fetch first page
  fetchVenues(searchParams, 1, false);
}, [searchParams]);

  useEffect(() => {
    fetchCities();
    fetchCategories();
  }, []);

  // Try mapping user's coords -> city and set defaults once cities are loaded
  useEffect(() => {
    const onLocationChanged = async () => {
      const coordsRaw = localStorage.getItem(STORAGE_COORDS);
      if (!coordsRaw || !cities || cities.length === 0 || defaultCitySet) return;
      try {
        const coords = JSON.parse(coordsRaw);
        const { city } = await reverseGeocode(coords.lat, coords.lon);
        if (city) {
          const matchedCity = cities.find((c) => {
            const cityLower = city.toLowerCase();
            const cNameLower = (c.city_name || "").toLowerCase();
            return cNameLower === cityLower || cityLower.includes(cNameLower) || cNameLower.includes(cityLower)
          });
          if (matchedCity) {
            await fetchRegions(matchedCity.city_id);
            await fetchSidebarRegions(matchedCity);
            setSelectedCity(matchedCity);
            setSearchParams((prev) => ({ ...prev, city_name: matchedCity.city_name }));
            setDefaultCitySet(true);
          } else {
            setSearchParams((prev) => ({ ...prev, city_name: city }));
          }
        }
      } catch (err) {
        console.error("Failed reverse geocoding initial city for venues:", err);
      }
    };
    window.addEventListener('wedeazzy:location-changed', onLocationChanged);
    return () => window.removeEventListener('wedeazzy:location-changed', onLocationChanged);
  }, [cities]);

useEffect(() => {
  const params = urlSearchParamsToObject(queryParams);
  setSearchParams((prev) => ({ ...prev, ...params }));

  if (cities.length > 0 && !defaultCitySet) {
    if (params.city_id) {
      const matchedCity = cities.find(
        (city) => city.city_id == params.city_id
      );
      if (matchedCity) {
        fetchRegions(matchedCity.city_id);
        fetchSidebarRegions(matchedCity); 
        setSelectedCity(matchedCity);
        setDefaultCitySet(true);
      }
    } else {
      const mumbai = cities.find(
        (city) => city.city_name.toLowerCase() === "mumbai"
      );
      if (mumbai) {
        setSelectedCity(mumbai);
        fetchRegions(mumbai.city_id);
        fetchSidebarRegions(mumbai); 
        setDefaultCitySet(true);
      }
    }
  }
}, [cities, location.search]);



useEffect(() => {
  const params = urlSearchParamsToObject(queryParams);
  setSearchParams((prev) => ({ ...prev, ...params }));

  if (params.city_name) {
    const matchedCity = cities.find(
      (city) => city.city_name === params.city_name
    );
    if (matchedCity) {
      setSelectedCity(matchedCity);
      fetchRegions(matchedCity.city_id);
      fetchSidebarRegions(matchedCity); 
    }
  }
}, [location.search, cities]);


  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && hasMore && !loadingMore) {
        const nextPage = currentPage + 1;
        setCurrentPage(nextPage);
        fetchVenues(searchParams, nextPage, true);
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


  return (
    <>

      <div className="header-margin"></div>
      {/* header top margin */}

      <Header1 staticHeader={true} />
      {/* End Header 1 */}

      <section className="pt-10">
        <div className="container">
          <div className="row">
            <div className="col-12 ">
              <div className="text-center mb-20">
                <h1 className="text-30 fw-600 text-blue-1 font-dancing-script">
                  Find Your Perfect Pet Clinic
                </h1>
              </div>
              {/* End text-center */}
              <MainFilterSearchBox
                setSelectedCity={setSelectedCity}
                selectedCity={selectedCity}
                searchParams={searchParams}
                cities={cities}
                regions={regions}
                handleCityChange={handleCityChange}
                handleSearchMainFilterSearch={handleSearchMainFilterSearch}
              />
            </div>
            {/* End col-12 */}
          </div>
        </div>
      </section>
      {/* Top SearchBanner */}

     <section className="layout-pt-sm layout-pb-sm">
        <div className="container">
          <div className="row y-gap-30">
            <div className="col-12">
              <TopHeaderFilter
              totalResult={venues?.totalResults || 0}
              regionName={venues?.region_name}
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
                    searchParams={searchParams}
                    onFilterChange={onFilterChange}
                    allCategories={allCategories}
                    handleCategoryDropDownChange={handleCategoryDropDownChange}
                    sidebarRegions={sidebarRegions}
                    setSidebarRegions={setSidebarRegions}
                    api={api}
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
                  <div className=" row y-gap-5">
                    <HotelProperties
                      venues={claimedOnlyView ? claimedVenues : venues}
                      filteredClaims={filteredClaims}
                      claimedOnlyView={claimedOnlyView}
                    />
                    {loadingMore && <p className="text-center">Loading more venues...</p>}
                    <div ref={loaderRef}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End layout for listing sidebar and content */}

      <CallToActions />
      {/* End Call To Actions Section */}

      <DefaultFooter footerType={"venue"} />
      {isMobile && <MobileBottomTab />}
    </>
  );
};

export default HotelListPage1;
