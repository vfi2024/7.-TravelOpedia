import { useState } from "react";
import {
  useAddDestinationMutation,
  useGetAllDestinationQuery,
} from "../api/destinationApi";

function AddDestination() {
  const [newCity, setNewCity] = useState("");
  const [newCountry, setNewCountry] = useState("");

  const [addDestinationMutation, resultobj] = useAddDestinationMutation();

  const { data: destinations } = useGetAllDestinationQuery();

  const handleAddDestination = (formData) => {
    const city = formData.get("city");
    const country = formData.get("country");

    const getNextId = () => {
      if (!destinations || destinations.length === 0) {
        return 1;
      }
      const maxId = Math.max(...destinations.map((dest) => dest.id));
      return maxId + 1;
    };

    addDestinationMutation({
      id: getNextId(),
      city: newCity,
      country: newCountry,
      daysNeeded: parseInt(Math.random() * 10) + 1,
    });

    setNewCity("");
    setNewCountry("");
  };

  return (
    <div className="py-4 border">
      <form action={handleAddDestination}>
        <div className="row col-10 offset-1">
          <h4> Enter a new Destination</h4>
          <div className="col-5 p-1">
            <input
              type="text"
              className="form-control"
              placeholder="Enter city ..."
              name="city"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
            ></input>
          </div>
          <div className="col-5 p-1">
            <input
              type="text"
              name="country"
              className="form-control"
              placeholder="Enter counter ..."
              value={newCountry}
              onChange={(e) => setNewCountry(e.target.value)}
            ></input>
          </div>
          <div className="col-2 p-1">
            <button className="btn btn-success form-control">Add</button>
          </div>
        </div>
      </form>
    </div>
  );
}
export default AddDestination;
