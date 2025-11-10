import { useState, useEffect } from "react";
import Input from "../modules/Input";

import cities from "../services/cities.json";

function HomePage() {
  const [searchHint, setSearchHint] = useState("");
  const [searchHints, setSearchHints] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const filteredCities = () => {
      const foundCity = cities.find((item) => item.startsWith(searchTerm));
      const foundCities = cities.filter((item) => item.startsWith(searchTerm));

      if (!searchTerm) {
        setSearchHint("");
        setSearchHints([]);
        return;
      }

      setSearchHint(foundCity);
      setSearchHints(foundCities);
    };

    filteredCities();
  }, [searchTerm]);

  return (
    <Input
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      searchHints={searchHints}
      searchHint={searchHint}
    />
  );
}

export default HomePage;
