const nigeriaEndpoint = 'https://restcountries.com/v3.1/name/Nigeria';

async function fetchData() {
    try {
        const response = await fetch(nigeriaEndpoint);
        const data = await response.json();

        const country = data[0];

        const container = document.getElementById("country-container");

        // Create Card
        const card = document.createElement("div");
        card.classList.add("card");

        // Create Flag Image
        const flag = document.createElement("img");
        flag.src = country.flags.svg;
        flag.alt = "Country Flag";

        // Create Info Section
        const info = document.createElement("div");
        info.classList.add("info");

        // Country Name
        const name = document.createElement("h3");
        name.textContent = country.name.common;

        // Official Name
        const official = document.createElement("p");
        official.textContent = "Official Name: " + country.name.official;

        // Capital
        const capital = document.createElement("p");
        capital.textContent = "Capital: " + country.capital;

        // Region
        const region = document.createElement("p");
        region.textContent = "Region: " + country.region;

        // Population
        const population = document.createElement("p");
        population.textContent =
            "Population: " + country.population.toLocaleString();

        // Currency
        const currency = document.createElement("p");
        currency.textContent =
            "Currency: " + Object.values(country.currencies)[0].name;

        // Languages
        const languages = document.createElement("p");
        languages.textContent =
            "Languages: " + Object.values(country.languages).join(",");

        // Append Info Elements
        info.append(
            name,
            official,
            capital,
            region,
            population,
            currency,
            languages
        );

        // Append Everything
        card.append(flag, info);
        container.appendChild(card);

    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

fetchData();
