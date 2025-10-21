import { parseStringPromise } from "xml2js";
import YAML from "yaml";

/**
The data API send back to us has diffrent format and has diffrent type and diffrent amount 
we should handle it for every single of them this file do this
 */


/*
in the order of json response the structure of joke has many ways to get it
1 (single part and one joke) : APIresponse ===> data ====> joke
2 (two part and one joke ) : APIresponse ===> data ===> setup , delivery
3 (single part and many jokes) : APIresponse ===> data ===> jokes ===> joke
4 (two part and many jokes) : APIresponse ===> data ===> jokes ===> setup , delivery
*/
export async function handleJSON(data) {
  const singleArray = [];
  const twopartArray = [];
  //User choose amount bigger than 1
  if (data.jokes !== undefined) {
    try {
      data.jokes.forEach(item => {
        if (item.type === "single") {
          singleArray.push(item.joke);
        } else if (item.type === "twopart") {
          twopartArray.push(item.setup + " " + item.delivery);
        }
      });
      //we should render an object no array so return it as an object
      return { singleArray, twopartArray };
    } catch (err) {
      console.error("❌ JSON parsing error:", err.message);
      return { singleArray: [], twopartArray: [], error: "Error parsing JSON" };
    }
  } 
  // user choosen amount 1
  else {
    try {
      if (data.type === "single") {
        return {
          singleArray: [data.joke],
          twopartArray: []
        };
      } else if (data.type === "twopart") {
        return {
          singleArray: [],
          twopartArray: [data.setup + " " + data.delivery]
        };
      } else {
        return {
          singleArray: [],
          twopartArray: [],
          error: "Unsupported JSON format"
        };
      }
    } catch (err) {
      console.error("❌ JSON parsing error:", err.message);
      return { singleArray: [], twopartArray: [], error: "Error parsing JSON" };
    }
  }
}


/**
As i said before there is for way to get joke its structure:
1 (single part and one joke) : APIresponse ===> data ===> joke[0]
2 (two part and one joke ) : APIresponse ===> data ===> setup[0] , delivery[0]
3 (single part and many jokes) : APIresponse ===> data ===> jokes[0] ===> Array of 'joke'(should use loop) ===> joke[0]
4 (two part and many jokes) : APIresponse ===> data ===> jokes[0] ===> Array of 'joke'(should use loop) ===> setup[0],delivery[0]
 */
export async function handleXML(data) {
  try {
    const result = await parseStringPromise(data);
    const singleArray = [];
    const twopartArray = [];

    // multi situation jokes
    if (result.data.jokes) {
      
      result.data.jokes[0].joke.forEach(jokeObj => {
          if(jokeObj.type[0] === "single"){
            singleArray.push(jokeObj.joke[0])
          }else if( jokeObj.type[0] === "twopart"){
            twopartArray.push(`${jokeObj.setup[0]}" "${jokeObj.delivery[0]}`)
          }
        })
      
    }
    // single situation joke
    else {
      const type = result.data.type[0];
      if (type === "single") {
        singleArray.push(result.data.joke[0]);
      } else if (type === "twopart") {
        twopartArray.push(`${result.data.setup[0]}" " ${result.data.delivery[0]}`);
      }
    }

    
    
    return { singleArray, twopartArray, error: "" };
  } catch (err) {
    console.error("❌ XML parsing error:", err.message);
    return { singleArray: [], twopartArray: [], error: "Error parsing XML" };
  }
}


/**
The structure of getting joke with yaml format is:
1 (single part and one joke) : APIresponse ===> joke
2 (two part and one joke ) : APIresponse ===> setup , delivery
3 (single part and many jokes) : APIresponse ===> Array of jokes object (should use loop) ===> joke
4 (two part and many jokes) : APIresponse ===> Array of jokes object (should use loop) ===> setup , delivery
 */
export async function handleYAML(data) {
  try {
    const parsed = YAML.parse(data);
    console.log(parsed)
    const singleArray = [];
    const twopartArray = [];

    // multi situation jokes
    if (parsed.jokes) {
      
      parsed.jokes.forEach(jokeObj => {
          if(jokeObj.type === "single"){
            singleArray.push(jokeObj.joke)
          }else if( jokeObj.type === "twopart"){
            twopartArray.push(`${jokeObj.setup}" "${jokeObj.delivery}`)
          }
        })
      
    }
    // single situation joke
    else {
      const type = parsed.type;
      if (type === "single") {
        singleArray.push(parsed.joke);
      } else if (type === "twopart") {
        twopartArray.push(`${parsed.setup}" " ${parsed.delivery}`);
      }
    }

    
    
    return { singleArray, twopartArray, error: "" };
  } catch (err) {
    console.error("❌ XML parsing error:", err.message);
    return { singleArray: [], twopartArray: [], error: "Error parsing XML" };
  }
}


