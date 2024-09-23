'use client'

import { useEffect, useRef, useState } from "react";
import { useJsApiLoader, Loader } from "@react-google-maps/api";
import { CiSearch } from "react-icons/ci";
import { IoCloseOutline } from "react-icons/io5";
import styled from "styled-components";

const PlaceSelection = styled.div`
  position: relative;
  z-index: 1000; /* Adjust as needed */
`;

const InputField = styled.input`
  position: relative;
  z-index: 1000; /* Adjust as needed */
  width: 100%;
  padding: 8px;
  margin-bottom: 8px;
`;
function GeoMapAddress({ setAddress, setWarning }) {
  const mapRef = useRef(null);
  const placeAutoCompleteRef = useRef(null);

  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  // const [geocoder, setGeoCoder] = useState(null);
  const [autocomplete, setAutoComplete] = useState(null);
  const [places, selectedPlace] = useState(null);
  const [searchedPlace, setSearchedPlace] = useState("");
  const [location, setLocation] = useState({ lat: null, lng: null });
  const libs = ["core", "maps", "places", "marker", "geocoding"];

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

        const uaeBounds = {
          north: parseFloat(process.env.NEXT_PUBLIC_MAP_NORTH),
          south: parseFloat(process.env.NEXT_PUBLIC_MAP_SOUTH),
          east: parseFloat(process.env.NEXT_PUBLIC_MAP_EAST),
          west: parseFloat(process.env.NEXT_PUBLIC_MAP_WEST),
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
        // const geocoder = new google.maps.Geocoder();
        // setGeoCoder(geocoder);

        // Setup bounds
        const cordinateBound = new google.maps.LatLngBounds(
          new google.maps.LatLng(uaeBounds.south, uaeBounds.west),
          new google.maps.LatLng(uaeBounds.north, uaeBounds.east)
        );

        // Setup autocomplete
        const gAutoComplete = new google.maps.places.Autocomplete(
          placeAutoCompleteRef.current,
          {
            bounds: cordinateBound,
            fields: [
              "address_components",
              "adr_address",
              "business_status",
              "formatted_address",
              "geometry",
            ],
            componentRestrictions: { country: "ae" }, // Use "ae" for UAE
          }
        );
        setAutoComplete(gAutoComplete);

        // Setup marker
        const newMarker = new google.maps.Marker({
          map: newMap,
          position: position,
        });
        setMarker(newMarker);

        // Listen for map clicks
        // newMap.addListener("click", (event) => {
        //   const latLng = event.latLng;

        //   if (
        //     latLng.lat() >= uaeBounds.south &&
        //     latLng.lat() <= uaeBounds.north &&
        //     latLng.lng() >= uaeBounds.west &&
        //     latLng.lng() <= uaeBounds.east
        //   ) {
        //     geocoder.geocode({ location: latLng }, (results, status) => {
        //       console.log(results,"results")
        //       if (status === "OK" && results) {
        //         console.log(results,"results")
        //         // make the address selected from
        //         setAddress(results[3] || results[-1]);
        //         setSearchedPlace(results[3]?.formatted_address);
        //         newMarker.setPosition(latLng);
        //         setLocation({ lat: latLng.lat(), lng: latLng.lng() });
        //         setWarning("");
        //       } else {
        //         setWarning("No address found");
        //         handleClear();
        //       }
        //     });
        //   } else {
        //     setWarning("Selected location is outside the UAE.");
        //     handleClear();
        //   }
        // });
       
        // Listen for autocomplete selection
        gAutoComplete.addListener("place_changed", () => {
          const place = gAutoComplete.getPlace();
          if (place.geometry) {
            const loc = place.geometry.location;
            newMap.setCenter(loc);
            newMap.setZoom(15);
            newMarker.setPosition(loc);
            setAddress(place);
            setWarning("");
            setLocation({ lat: loc.lat(), lng: loc.lng() }); // Update location state
            setSearchedPlace(place?.formatted_address);
          } else {
            setWarning("No details available for input: '" + place.name + "'");
            handleClear();
          }
        });
      }
    };

    initMap();
  }, [isLoaded]);
  // Clear function
  const handleClear = () => {
    setAddress("");
    setSearchedPlace("");
    setLocation({ lat: null, lng: null });
  };

  return (
    <PlaceSelection className="place-selection">
      <CiSearch
        style={{
          position: "absolute",
          left: "10px",
          fontSize: "1.5em",
          cursor: "pointer",
          top: "6px",
        }}
      />
      <input
        ref={placeAutoCompleteRef}
        value={searchedPlace} // Bind input value to state
        onChange={(e) => setSearchedPlace(e.target.value)} // Update state on change
        type="text"
        placeholder="Search for an address"
        style={{
          width: "100%",
          padding: "8px 30px 8px 40px",
          marginBottom: "8px",
          boxSizing: "border-box",
          border: "1px solid #000000",
        }}
      />
      {searchedPlace && (
        <IoCloseOutline
          onClick={handleClear}
          style={{
            position: "absolute",
            right: "10px",
            fontSize: "1.5em",
            cursor: "pointer",
            top: "6px",
          }}
        />
      )}

      {isLoaded ? (
        <div>
          <div style={{ width: "100%", height: "400px" }} ref={mapRef} />
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </PlaceSelection>
  );
}
export default GeoMapAddress;
