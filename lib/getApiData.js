import axios from "axios";

export default async function getApiData(url = "/posts") {
  //   let result = await fetch(`https://jsonplaceholder.typicode.com${url}`);
  //   return result.json();
  let result = await axios(`https://jsonplaceholder.typicode.com${url}`);
  return result.data;
}
