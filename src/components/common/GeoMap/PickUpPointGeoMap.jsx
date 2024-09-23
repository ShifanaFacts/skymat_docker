'use client'
import { useEffect, useRef, useState } from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import styled from "styled-components";
import { FaShop } from "react-icons/fa6";
import { GrWorkshop } from "react-icons/gr";

const PlaceSelection = styled.div`
  position: relative;
  z-index: 1000;
`;

const MapContainer = styled.div`
  width: 100%;
  height: 100%;
`;

function PickUpPointGeoMap({ pickupPointAddress,setPickupPointSelected,pickupPointSelected,assignSavedValues}) {
  const mapRef = useRef(null);

  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [geocoder, setGeoCoder] = useState(null);
  const [location, setLocation] = useState({ lat: null, lng: null });

  const libs = ["core", "maps", "places", "marker", "geocoding"];
  
  const pickupPoints = [
    { lat: 25.276987, lng: 55.296249, name: "Dubai Mall" },
    { lat: 25.204849, lng: 55.270783, name: "Burj Khalifa" },
    { lat: 24.453884, lng: 54.377344, name: "Sheikh Zayed Grand Mosque" },
    { lat: 25.0657, lng: 55.17128, name: "Mall of the Emirates" },
  ];

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    version: "weekly",
    libraries: libs,
  });

  useEffect(() => {
    const initMap = async () => {
      if (isLoaded) {
        const position = {
          lat: parseFloat(process.env.NEXT_PUBLIC_MAP_CENTER_LAT),
          lng: parseFloat(process.env.NEXT_PUBLIC_MAP_CENTER_LNG),
        };

        const mapOptions = {
          center: position,
          zoom: 6,
          mapId: "NEXTJS_MAPID",
        };

        // Setup map
        const newMap = new google.maps.Map(mapRef.current, mapOptions);
        setMap(newMap);

        // Setup geocoder
        const geocoder = new google.maps.Geocoder();
        setGeoCoder(geocoder);

        // Place pickup points on the map
        if (pickupPointAddress && pickupPointAddress.length>0) {
          pickupPointAddress?.forEach((point) => {
            const shopMarker = new google.maps.Marker({
              position: { lat: parseFloat(point.PPM_GEO_LAT), lng: parseFloat(point.PPM_GEO_LONG) },
              map: newMap,
              icon: {
                url: "/assets/icons/pickup.png",
                scaledSize: new google.maps.Size(38, 38),
              },
              title: point.name,
            });
        
            // Add click listener to each shop marker
            shopMarker.addListener("click", () => {
              setPickupPointSelected(point); // Update state with the selected point
              setLocation({ lat:parseFloat(point.PPM_GEO_LAT), lng: parseFloat(point.PPM_GEO_LONG) });
              newMap.setCenter({ lat: parseFloat(point.PPM_GEO_LAT), lng: parseFloat(point.PPM_GEO_LONG) });
              newMap.setZoom(12);
             
            });
          });
        } 
      }
    };
    initMap();
  }, [isLoaded]);

  useEffect(() => {
    if (pickupPointSelected ) {
      const { PPM_GEO_LAT, PPM_GEO_LONG } = pickupPointSelected;
      const newCenter = { lat: parseFloat(PPM_GEO_LAT), lng: parseFloat(PPM_GEO_LONG) };
      map.setCenter(newCenter);
      map.setZoom(18);
    }
  }, [pickupPointSelected]);

  return (
    <PlaceSelection className="place-selection">
      {isLoaded ? (
          <MapContainer style={{ width: "100%", height: "400px" }} ref={mapRef} />
      ) : (
        <p>Loading...</p>
      )}
    </PlaceSelection>
  );
}

export default PickUpPointGeoMap;


