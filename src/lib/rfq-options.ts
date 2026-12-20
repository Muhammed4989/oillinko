import { catalogue, sectors, originCountries } from "./catalogue";

// Only send the labels used by the form to the client.
export const rfqOptions = {
  categories: catalogue.map(({ slug, name }) => ({ slug, name })),
  sectors: sectors.map(({ id, name }) => ({ id, name })),
  originCountries,
};
