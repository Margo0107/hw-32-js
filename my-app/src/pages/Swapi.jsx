import { useEffect, useState } from "react";
import { Typography, List, ListItem } from "@mui/material";

function Swapi() {
  const [people, setPeople] = useState([]);

  useEffect(() => {
    fetch("https://swapi.dev/api/people/")
      .then((res) => res.json())
      .then((data) => setPeople(data.results));
  }, []);

  return (
    <div>
      <Typography variant="h5">characters Star Wars</Typography>
      <List>
        {people.map((p, i) => (
          <ListItem key={i}>{p.name}</ListItem>
        ))}
      </List>
    </div>
  );
}
export default Swapi;
