//Getting data from dataset 
const dataStuff = require("./data");  


//Do fake OCR simulation 
function getTextFromImg(pathToImage) {
    //replace this part with actual OCR 
    let fakeOutput = "Ashoka pillar inscription written in Prakrit";
    return fakeOutput; 
}

function cleanUpText(rawTxt) {
    if (!rawTxt) {
        return ""; 
    }
    let temp = rawTxt.toLowerCase();   
    temp = temp.trim();//removes any extra space
    return temp;
}


//Match against dataset
function findInscriptionDetails(txt) {

    let detected = null; // storing result here 

    for (let i=0;i<dataStuff.length;i++) {
        let currentItem = dataStuff[i];

        // keyword match 
        if (txt.indexOf(currentItem.keyword) !==-1) {

            detected = {
                language: currentItem.language,
                script: currentItem.script,
                area: currentItem.area,
                time_period: currentItem.period,
                //works for demo
                confidence: (0.69 + Math.random() * 0.2).toFixed(2)
            };
            break;//stop once we find something

        }
    }

    //fallback if nothing matched
    if (!detected) {
        detected = {
            language: "Unknown",
            script: "Unknown",
            area: "Unknown",
            time_period: "Unknown",
            confidence: "0.50" //Example
        };
    }
    return detected;

}

//main par
function runAnalysis(imgPath) {
    const txt = getTextFromImg(imgPath);
    const cleaned = cleanUpText(txt);
    //I could inline this but keeping separate for debugging
    const finalResult = findInscriptionDetails(cleaned);
    //merging manually instead of spreading 
    return {
        extracted_text: txt,
        language: finalResult.language,
        script: finalResult.script,
        area: finalResult.area,
        time_period: finalResult.time_period,
        confidence: finalResult.confidence
    };
}


//testrunner
function testRunModule() {

    const img = "inscription.jpg"; //hardcoded test file
    let res = runAnalysis(img);
    console.log("Digital Panini: Module 1\n");
    //printing one by one
    console.log("Extracted Text:", res.extracted_text);
    console.log("Language:", res.language);
    console.log("Script:", res.script);
    //group these later if you want
    console.log("Area:", res.area);
    console.log("Time Period:", res.time_period);
    console.log("Confidence:", res.confidence);
    //console.log(res);//used this earlier for debugging(wont need anymore ig)
}


//run it
testRunModule();