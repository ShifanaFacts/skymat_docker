"use ";

import { useEffect, useRef, useMemo ,useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";

function GeoMapAddress() {
  // hooks
  const mapRef = useRef(null);
  const [address, setAddress] = useState("");
  useEffect(() => {
    const initMap = async () => {
      const loader = new Loader({
        apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
        version: "weekly",
      });
      const { Map } = await loader.importLibrary("maps");
      const { Geocoder } = await loader.importLibrary("geocoding");
      const geocoder = new Geocoder();

      const position = {
        lat: 23.4241,  // Center of UAE
        lng: 53.8478,
      };

      const uaeBounds = {
        north: 26.0750, // Northernmost point
        south: 22.6390, // Southernmost point
        east: 56.1189,  // Easternmost point
        west: 51.1534,  // Westernmost point
      };
      //   setup marker
      const { AdvancedMarkerElement } = await loader.importLibrary("marker");
      // map options
      const mapOptions = {
        center: position,
        zoom: 6,
        mapId: "NEXTJS_MAPID",
        restriction: {
          latLngBounds: new google.maps.LatLngBounds(
            new google.maps.LatLng(uaeBounds.south, uaeBounds.west),
            new google.maps.LatLng(uaeBounds.north, uaeBounds.east)
          ),
          strictBounds: true,
        },
      };
      // SETUP THE MAP
      const map = new Map(mapRef.current, mapOptions);
      //   put the marker
      const marker = new AdvancedMarkerElement({
        map: map,
        position: position,
      });
      map.addListener("click", async (event) => {
        const latLng = event.latLng;

        geocoder.geocode({
          location: latLng,
          bounds: new google.maps.LatLngBounds(
            new google.maps.LatLng(uaeBounds.south, uaeBounds.west),
            new google.maps.LatLng(uaeBounds.north, uaeBounds.east)
          ),
        }, (results, status) => {
          if (status === "OK" && results[0]) {
            setAddress(results[0].formatted_address);
          } else {
            setAddress("No address found");
          }
        });
      });
    };

    initMap();
  }, []);
  return (
    <div>
      <div style={{ width: "100%", height: "400px" }} ref={mapRef} />
      <div>
        <strong>Selected Address:</strong> {address}
      </div>
    </div>
  );
}

export default GeoMapAddress;
