import axios from "axios";

export default async function getApiData(url = "/posts") {
  //   let result = await fetch(`https://jsonplaceholder.typicode.com${url}`, {
  //     next: {
  //       revalidate: 10, // sec after 10sec checking and get new data
  //     },
  //   });
  //   return result.json();
  let result = await axios(`https://jsonplaceholder.typicode.com${url}`, {
    next: {
      revalidate: 10, // sec after 10sec checking and get new data
    },
  });
  return result.data;
}
