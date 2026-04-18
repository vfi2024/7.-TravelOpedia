import { useGetAllDestinationQuery } from "../api/destinationApi";

import Destination from "./Destination";

import { useState } from "react";

function DestinationList() {
  const { data, isLoading, isSuccess, isError, error } =
    useGetAllDestinationQuery();

  let content;
  if (isLoading) {
    content = <p>Loading ...</p>;
  } else if (isSuccess) {
    content = data.map((destination) => {
      return (
        <Destination
          destination={destination}
          key={destination.id}
        ></Destination>
      );
    });
  } else if (isError) {
    content = <p>{error}</p>;
  }

  return <div>{content}</div>;
}

export default DestinationList;
