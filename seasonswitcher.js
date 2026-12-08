let seasonsmallimageelement = document.getElementById("seasonsmallimage");
let seasonmediumimageelement = document.getElementById("seasonmediumimage");

let springsmallimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-spring-xs-img.png";
let springmediumimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-spring-md-img.png";

let summersmallimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-summer-xs-img.png";
let summermediumimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-summer-md-img.png";

let autumnsmallimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-autumn-xs-img.png";
let autumnmediumimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-autumn-md-img.png";

let wintersmallimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-winter-xs-img.png";
let wintermediumimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-winter-md-img.png";

function changeseasontospring() {
    seasonsmallimageelement.src = springsmallimage;
    seasonmediumimageelement.src = springmediumimage;
}

function changeseasontosummer() {
    seasonsmallimageelement.src = summersmallimage;
    seasonmediumimageelement.src = summermediumimage;
}

function changeseasontoautumn() {
    seasonsmallimageelement.src = autumnsmallimage;
    seasonmediumimageelement.src = autumnmediumimage;
}

function changeseasontowinter() {
    seasonsmallimageelement.src = wintersmallimage;
    seasonmediumimageelement.src = wintermediumimage;
}