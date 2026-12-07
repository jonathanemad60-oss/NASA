//>>>>>>>>>>>>>>>>>>>>>>>verbal
var sideMenu = document.getElementById("sidebar");
var menuButton = document.getElementById("sidebar-toggle");
var menuLinks = document.querySelectorAll(".nav-link");
var pageSections = document.querySelectorAll(".app-section");
var dateBox = document.getElementById("apod-date");
var dateField = document.getElementById("apod-date-input");
var loadBtn = document.getElementById("load-date-btn");
var todayButton = document.getElementById("today-apod-btn");
var loaderBox = document.getElementById("apod-loading");
var imageBox = document.getElementById("apod-image");
var videoBox = document.getElementById("apod-video");
var titleBox = document.getElementById("apod-title");
var dateInfoBox = document.getElementById("apod-date-detail");
var descBox = document.getElementById("apod-explanation");
var creditBox = document.getElementById("apod-copyright");
var infoDateBox = document.getElementById("apod-date-info");
var typeBox = document.getElementById("apod-media-type");
var launchBox = document.getElementById("featured-launch");
var launchesList = document.getElementById("launches-grid");
var planetItems = document.querySelectorAll(".planet-card");
var planetImg = document.getElementById("planet-detail-image");
var planetNameTitle = document.getElementById("planet-detail-name");
var planetDesc = document.getElementById("planet-detail-description");
var distanceCell = document.getElementById("planet-distance");
var radiusCell = document.getElementById("planet-radius");
var massCell = document.getElementById("planet-mass");
var densityCell = document.getElementById("planet-density");
var orbitCell = document.getElementById("planet-orbital-period");
var rotationCell = document.getElementById("planet-rotation");
var moonsCell = document.getElementById("planet-moons");
var gravityCell = document.getElementById("planet-gravity");
var discovererCell = document.getElementById("planet-discoverer");
var discoveryDateCell = document.getElementById("planet-discovery-date");
var bodyTypeCell = document.getElementById("planet-body-type");
var volumeCell = document.getElementById("planet-volume");
var factsList = document.getElementById("planet-facts");
var perihelionCell = document.getElementById("planet-perihelion");
var aphelionCell = document.getElementById("planet-aphelion");
var eccentricityCell = document.getElementById("planet-eccentricity");
var inclinationCell = document.getElementById("planet-inclination");
var tiltCell = document.getElementById("planet-axial-tilt");
var tempCell = document.getElementById("planet-temp");
var escapeCell = document.getElementById("planet-escape");
var compareBody = document.getElementById("planet-comparison-tbody");
var dateLabel = document.getElementById("apod-date-label");
var allPlanets = [];

var quickFacts = {
  mercury: [
    "The smallest planet in the Solar System",
    "Has no moons",
    "The closest planet to the Sun",
    "Has extreme temperature changes",
  ],

  venus: [
    "The hottest planet in the Solar System",
    "Has a very thick atmosphere",
    "Rotates in the opposite direction to most planets",
    "Has no moons",
  ],

  earth: [
    "The only known planet with life",
    "About 71% of its surface is covered by water",
    "Has one natural moon",
    "Its atmosphere is rich in nitrogen",
  ],

  mars: [
    "Known as the Red Planet",
    "Home to Olympus Mons, a giant volcano",
    "Has two small moons",
    "Shows evidence of ancient liquid water",
  ],

  jupiter: [
    "The largest planet in the Solar System",
    "Has the Great Red Spot, a giant storm",
    "Has a very strong magnetic field",
    "Has many natural moons",
  ],

  saturn: ["Famous for its spectacular ring system", "Is the least dense planet", "Has many moons", "Is a gas giant"],

  uranus: ["Rotates on its side", "Has a blue-green appearance due to methane", "Is an ice giant", "Has faint rings"],

  neptune: [
    "The farthest planet from the Sun",
    "Has extremely strong winds",
    "Is an ice giant",
    "Has a deep blue appearance",
  ],
};
var planetColorMap = {
  mercury: "#eab308",
  venus: "#f97316",
  earth: "#3b82f6",
  mars: "#ef4444",
  jupiter: "#fb923c",
  saturn: "#facc15",
  uranus: "#06b6d4",
  neptune: "#2563eb",
};
var planetTypeMap = {
  mercury: "Terrestrial",
  venus: "Terrestrial",
  earth: "Terrestrial",
  mars: "Terrestrial",
  jupiter: "Gas Giant",
  saturn: "Gas Giant",
  uranus: "Ice Giant",
  neptune: "Ice Giant",
};
//>>>>>>>>>>>>>>>>>>>>>>>>>>even
loadBtn.addEventListener("click", function () {
  loadChosenDate();
});

todayButton.addEventListener("click", function () {
  loadTodayImage();
});
menuButton.addEventListener("click", function () {
  sideMenu.classList.toggle("sidebar-open");
});
menuLinks.forEach(function (linkEl) {
  linkEl.addEventListener("click", function () {
    sideMenu.classList.remove("sidebar-open");
  });
});
document.addEventListener("click", function (ev) {
  if (!sideMenu.contains(ev.target) && !menuButton.contains(ev.target)) {
    sideMenu.classList.remove("sidebar-open");
  }
});

// >>>>>>>>>>>>>function
async function fetchApod(pickedDate) {
  try {
    // Show Loading
    loaderBox.classList.remove("hidden");

    // API URL
    var apiLink = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";

    if (pickedDate) {
      var apiDate = pickedDate.replace(/-/g, "").slice(2);

      apiLink += "/" + apiDate;
    }

    // Fetch Data
    var apiResponse = await fetch(apiLink);

    if (!apiResponse.ok) {
      throw new Error("NASA API Error: " + apiResponse.status);
    }

    var resultData = await apiResponse.json();

    // Get APOD Object
    var apodInfo = Array.isArray(resultData) ? resultData[0] : resultData;

    if (!apodInfo || !apodInfo.date) {
      throw new Error("APOD data or date is missing");
    }

    // Update Text
    dateBox.innerHTML = apodInfo.date;
    titleBox.innerHTML = apodInfo.title || "";
    descBox.innerHTML = apodInfo.explanation || "";
    creditBox.innerHTML = apodInfo.copyright || apodInfo.credit || "";
    dateInfoBox.innerHTML = apodInfo.date;
    infoDateBox.innerHTML = apodInfo.date;
    typeBox.innerHTML = apodInfo.media_type || "";
    // Update Image
    if (apodInfo.media_type === "image" && (apodInfo.hdurl || apodInfo.url)) {
      imageBox.src = apodInfo.hdurl || apodInfo.url;
      imageBox.alt = apodInfo.alt || apodInfo.title || "NASA APOD";
      imageBox.hidden = false;

      videoBox.hidden = true;
      videoBox.src = "";
    } else if (apodInfo.media_type === "video") {
      var videoFile = "";

      if (apodInfo.basic_html) {
        var videoMatch = apodInfo.basic_html.match(/<source[^>]+src="([^"]+\.mp4)"/i);

        if (videoMatch) {
          videoFile = videoMatch[1];
        }
      }

      if (videoFile) {
        imageBox.hidden = true;

        videoBox.src = videoFile;
        videoBox.hidden = false;
      } else if (apodInfo.hdurl) {
        videoBox.hidden = true;
        videoBox.src = "";

        imageBox.src = apodInfo.hdurl;
        imageBox.alt = apodInfo.alt || apodInfo.title || "NASA APOD";
        imageBox.hidden = false;
      } else {
        imageBox.hidden = true;
        videoBox.hidden = true;
        videoBox.src = "";
      }
    } else {
      imageBox.hidden = true;
      videoBox.hidden = true;
      videoBox.src = "";
    }
    // Update Date Input
    dateField.value = apodInfo.date;

    var datePieces = apodInfo.date.split("-");

    var readableDate = new Date(datePieces[0], datePieces[1] - 1, datePieces[2]);

    dateLabel.innerHTML = readableDate.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  } catch (err) {
    console.log("NASA Error:", err);
  } finally {
    // Hide Loading
    loaderBox.classList.add("hidden");
  }
}

async function fetchLaunches() {
  try {
    var apiLink = "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";
    var apiResponse = null;

    try {
      apiResponse = await fetch(apiLink);
    } catch (networkError) {
      apiResponse = null;
    }

    if (!apiResponse || !apiResponse.ok) {
      apiLink = "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";
      apiResponse = await fetch(apiLink);
    }

    if (!apiResponse.ok) {
      throw new Error("API Error: " + apiResponse.status);
    }

    var resultData = await apiResponse.json();
    if (!resultData.results || resultData.results.length === 0) {
      launchBox.innerHTML = `
        <p class="text-center text-slate-400 p-8">
          No upcoming launches available.
        </p>
      `;
      return;
    }

    // FEATURED LAUNCH
    var firstLaunch = resultData.results[0];
    var launchDateObj = firstLaunch.net ? new Date(firstLaunch.net) : null;
    var launchDateText =
      launchDateObj && !isNaN(launchDateObj.getTime())
        ? launchDateObj.toLocaleDateString("en-US", {
            month: "long",
            day: "2-digit",
            year: "numeric",
          })
        : "Date TBD";
    var launchTimeText =
      launchDateObj && !isNaN(launchDateObj.getTime())
        ? launchDateObj.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })
        : "Time TBD";
    var daysLeft =
      launchDateObj && !isNaN(launchDateObj.getTime())
        ? Math.max(0, Math.ceil((launchDateObj - new Date()) / (1000 * 60 * 60 * 24)))
        : "TBD";
    var launchAgency = firstLaunch.launch_service_provider
      ? firstLaunch.launch_service_provider.name
      : "Unknown Agency";
    var rocketName =
      firstLaunch.rocket && firstLaunch.rocket.configuration ? firstLaunch.rocket.configuration.name : "Unknown Rocket";
    var statusText = firstLaunch.status ? firstLaunch.status.abbrev : "Unknown";
    var padName = firstLaunch.pad ? firstLaunch.pad.name : "Unknown Location";
    var launchCountry =
      firstLaunch.pad && firstLaunch.pad.location && firstLaunch.pad.location.country
        ? firstLaunch.pad.location.country.name
        : "Unknown Country";
    var launchImage = firstLaunch.image ? firstLaunch.image.image_url : "";
    var missionDesc =
      firstLaunch.mission && firstLaunch.mission.description
        ? firstLaunch.mission.description
        : "No mission description available.";
    var launchLink = firstLaunch.url ? firstLaunch.url : "#";
    launchBox.innerHTML = `
      <div
        class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">

        <div
          class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>

        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">

          <div class="flex flex-col justify-between">
            <div>

              <div class="flex items-center gap-3 mb-4">
                <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                  <i class="fas fa-star"></i>
                  Featured Launch
                </span>

                <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                  ${statusText}
                </span>
              </div>

              <h3 class="text-3xl font-bold mb-3 leading-tight">
                ${firstLaunch.name || "Unknown Launch"}
              </h3>

              <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                <div class="flex items-center gap-2">
                  <i class="fas fa-building"></i>
                  <span>${launchAgency}</span>
                </div>

                <div class="flex items-center gap-2">
                  <i class="fas fa-rocket"></i>
                  <span>${rocketName}</span>
                </div>
              </div>

              <div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                <i class="fas fa-clock text-2xl text-blue-400"></i>
                <div>
                  <p class="text-2xl font-bold text-blue-400">
                    ${daysLeft}
                  </p>
                  <p class="text-xs text-slate-400">Days Until Launch</p>
                </div>
              </div>

              <div class="grid xl:grid-cols-2 gap-4 mb-6">

                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-calendar"></i>
                    Launch Date
                  </p>
                  <p class="font-semibold">${launchDateText}</p>
                </div>

                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-clock"></i>
                    Launch Time
                  </p>
                  <p class="font-semibold">${launchTimeText}</p>
                </div>

                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-map-marker-alt"></i>
                    Location
                  </p>
                  <p class="font-semibold text-sm">${padName}</p>
                </div>

                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-globe"></i>
                    Country
                  </p>
                  <p class="font-semibold">${launchCountry}</p>
                </div>

              </div>

              <p class="text-slate-300 leading-relaxed mb-6">
                ${missionDesc}
              </p>

            </div>

            <div class="flex flex-col md:flex-row gap-3">

              <a
                href="${launchLink}"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                <i class="fas fa-info-circle"></i>
                View Full Details
              </a>

              <div class="icons self-end md:self-center">
                <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>

                <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                  <i class="fas fa-bell"></i>
                </button>
              </div>

            </div>
          </div>

          <div class="relative">
            <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">

              ${
                launchImage
                  ? `
                <img
                  src="${launchImage}"
                  alt="${firstLaunch.name || "Featured Launch"}"
                  class="w-full h-full min-h-[400px] object-cover"
                >
              `
                  : `
                <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800">
                  <i class="fas fa-rocket text-9xl text-slate-700/50"></i>
                </div>
              `
              }

              <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>

            </div>
          </div>

        </div>
      </div>
    `;
    // ALL UPCOMING LAUNCHES

    var cardsHTML = "";

    resultData.results.slice(1).forEach(function (launchObj) {
      var cardDate = launchObj.net ? new Date(launchObj.net) : null;

      var checkedDate = cardDate && !isNaN(cardDate.getTime());

      var pickedDate = checkedDate
        ? cardDate.toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })
        : "Date TBD";

      var timeText = checkedDate
        ? cardDate.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "UTC",
          }) + " UTC"
        : "TBD";

      var agencyName = launchObj.launch_service_provider ? launchObj.launch_service_provider.name : "Unknown Agency";

      var rocketObj =
        launchObj.rocket && launchObj.rocket.configuration ? launchObj.rocket.configuration.name : "Unknown Rocket";

      var statusCode = launchObj.status ? launchObj.status.abbrev : "TBD";

      var padLocation = launchObj.pad ? launchObj.pad.name : "Unknown Location";

      var countryName =
        launchObj.pad && launchObj.pad.location && launchObj.pad.location.country
          ? launchObj.pad.location.country.name
          : "Unknown Country";

      var imageUrl = launchObj.image && launchObj.image.image_url ? launchObj.image.image_url : "";

      var descText =
        launchObj.mission && launchObj.mission.description
          ? launchObj.mission.description
          : "No mission description available.";

      var cardLink = launchObj.url ? launchObj.url : "#";

      var badgeColor = "bg-blue-500/90";

      if (statusCode === "Go") {
        badgeColor = "bg-green-500/90";
      } else if (statusCode === "TBC") {
        badgeColor = "bg-yellow-500/90";
      } else if (statusCode === "TBD") {
        badgeColor = "bg-blue-500/90";
      } else if (statusCode === "Hold" || statusCode === "Failure") {
        badgeColor = "bg-red-500/90";
      }

      var cardHTML = `
    <div
      class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">

      <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden">

        ${
          imageUrl
            ? `
          <img
            src="${imageUrl}"
            alt="${launchObj.name || "Launch"}"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          >
        `
            : `
          <i class="fas fa-rocket text-5xl text-slate-700"></i>
        `
        }

        <div class="absolute top-3 right-3">
          <span
            class="px-3 py-1 ${badgeColor} text-white backdrop-blur-sm rounded-full text-xs font-semibold">
            ${statusCode}
          </span>
        </div>

      </div>

      <div class="p-5">

        <div class="mb-3">

          <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
            ${launchObj.name || "Unknown Launch"}
          </h4>

          <p class="text-sm text-slate-400 flex items-center gap-2">
            <i class="fas fa-building text-xs"></i>
            ${agencyName}
          </p>

        </div>

        <div class="space-y-2 mb-4">

          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-calendar text-slate-500 w-4"></i>
            <span class="text-slate-300">${pickedDate}</span>
          </div>

          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-clock text-slate-500 w-4"></i>
            <span class="text-slate-300">${timeText}</span>
          </div>

          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-rocket text-slate-500 w-4"></i>
            <span class="text-slate-300">${rocketObj}</span>
          </div>

          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
            <span class="text-slate-300 line-clamp-1">${padLocation}</span>
          </div>

          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-globe text-slate-500 w-4"></i>
            <span class="text-slate-300">${countryName}</span>
          </div>

        </div>

        <p class="text-sm text-slate-400 line-clamp-2 mb-4">
          ${descText}
        </p>

        <div class="flex items-center gap-2 pt-4 border-t border-slate-700">

          <a
            href="${cardLink}"
            target="_blank"
            rel="noopener noreferrer"
            class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold text-center">
            Details
          </a>

          <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <i class="far fa-heart"></i>
          </button>

        </div>

      </div>
    </div>
  `;

      cardsHTML += cardHTML;
    });

    launchesList.innerHTML = cardsHTML;
  } catch (err) {
    console.log("Launches Error:", err);

    launchBox.innerHTML = `
      <p class="text-center text-red-400 p-8">
        Failed to load featured launch. Please try again later.
      </p>
    `;

    launchesList.innerHTML = `
      <p class="text-center text-red-400 p-8">
        Failed to load upcoming launches. Please try again later.
      </p>
    `;
  }
}

async function fetchPlanets() {
  try {
    var apiLink = "https://solar-system-opendata-proxy.vercel.app/api/planets";

    var apiResponse = await fetch(apiLink);

    if (!apiResponse.ok) {
      throw new Error("Planets API Error: " + apiResponse.status);
    }

    var resultData = await apiResponse.json();

    allPlanets = resultData.bodies.filter(function (rowHTML) {
      return rowHTML.isPlanet === true;
    });
    var earthData = allPlanets.find(function (planetItem) {
      return planetItem.englishName.toLowerCase() === "earth";
    });

    if (earthData) {
      renderPlanet(earthData);
    }

    // Update Planet Cards
    planetItems.forEach(function (item) {
      var planetKey = item.getAttribute("data-planet-id");

      var planetObj = allPlanets.find(function (planetItem) {
        return planetItem.englishName.toLowerCase() === planetKey;
      });

      if (planetObj) {
        var nameValue = item.querySelector("h4");
        var distanceCell = item.querySelector("p");

        var auValue = planetObj.semimajorAxis / 149597870.7;

        nameValue.textContent = planetObj.englishName;
        distanceCell.textContent = auValue.toFixed(2) + " AU";
      }
    });
    buildComparisonTable();
  } catch (err) {
    console.log("Planets Error:", err);
  }
}

function openPage(targetSection) {
  pageSections.forEach(function (sectionEl) {
    sectionEl.classList.add("hidden");
  });

  var currentPage = document.getElementById(targetSection);
  currentPage.classList.remove("hidden");
}
menuLinks.forEach(function (linkEl) {
  linkEl.addEventListener("click", function (evt) {
    evt.preventDefault();

    var targetSection = linkEl.getAttribute("data-section");

    menuLinks.forEach(function (navItem) {
      navItem.classList.remove("bg-blue-500/10", "text-blue-400");

      navItem.classList.add("text-slate-300", "hover:bg-slate-800");
    });

    linkEl.classList.remove("text-slate-300", "hover:bg-slate-800");

    linkEl.classList.add("bg-blue-500/10", "text-blue-400");

    openPage(targetSection);
  });
});

function todayString() {
  var todayDate = new Date();

  var yearNum = todayDate.getFullYear();
  var monthNum = String(todayDate.getMonth() + 1).padStart(2, "0");
  var dayNum = String(todayDate.getDate()).padStart(2, "0");

  return yearNum + "-" + monthNum + "-" + dayNum;
}
function loadChosenDate() {
  var chosenDate = dateField.value;

  if (chosenDate === "") {
    console.log("Please select a date");
    return;
  }

  fetchApod(chosenDate);
}
// Load today's date
function loadTodayImage() {
  var todayDate = todayString();
  fetchApod(todayDate);
}

function renderPlanet(planetItem) {
  // Planet Image
  planetImg.src = "./images/" + planetItem.englishName.toLowerCase() + ".png";
  planetImg.alt = planetItem.englishName;

  // Basic Information
  planetNameTitle.textContent = planetItem.englishName;
  planetDesc.textContent = planetItem.englishName + " is a planet in our Solar System.";

  distanceCell.textContent = planetItem.semimajorAxis.toLocaleString() + " km";

  radiusCell.textContent = planetItem.meanRadius.toLocaleString() + " km";

  // Mass
  if (planetItem.mass) {
    massCell.textContent = planetItem.mass.massValue + " × 10" + planetItem.mass.massExponent + " kg";
  } else {
    massCell.textContent = "N/A";
  }

  densityCell.textContent = planetItem.density != null ? planetItem.density + " g/cm³" : "N/A";

  orbitCell.textContent = planetItem.sideralOrbit != null ? planetItem.sideralOrbit.toFixed(2) + "days" : "N/A";

  rotationCell.textContent =
    planetItem.sideralRotation != null ? planetItem.sideralRotation.toFixed(2) + " hours" : "N/A";

  moonsCell.textContent = planetItem.moons ? planetItem.moons.length : "0";

  gravityCell.textContent = planetItem.gravity != null ? planetItem.gravity + " m/s²" : "N/A";

  // Discovery Information
  discovererCell.textContent = planetItem.discoveredBy || "Known since antiquity";
  discoveryDateCell.textContent = planetItem.discoveryDate || "Ancient times";
  bodyTypeCell.textContent = planetItem.bodyType || "Planet";

  // Volume
  if (planetItem.vol) {
    volumeCell.textContent = planetItem.vol.volValue + " × 10" + planetItem.vol.volExponent + " km³";
  } else {
    volumeCell.textContent = "N/A";
  }

  // Orbital Characteristics
  perihelionCell.textContent = planetItem.perihelion != null ? planetItem.perihelion.toLocaleString() + " km" : "N/A";

  aphelionCell.textContent = planetItem.aphelion != null ? planetItem.aphelion.toLocaleString() + " km" : "N/A";

  eccentricityCell.textContent = planetItem.eccentricity != null ? planetItem.eccentricity : "N/A";

  inclinationCell.textContent = planetItem.inclination != null ? planetItem.inclination + "°" : "N/A";

  tiltCell.textContent = planetItem.axialTilt != null ? planetItem.axialTilt + "°" : "N/A";

  tempCell.textContent = planetItem.avgTemp != null ? (planetItem.avgTemp - 273.15).toFixed(2) + "°C" : "N/A";

  escapeCell.textContent = planetItem.escape != null ? planetItem.escape + " km/s" : "N/A";

  // Quick Facts
  factsList.innerHTML = "";

  var planetKey = planetItem.englishName.toLowerCase();

  quickFacts[planetKey].forEach(function (factText) {
    factsList.innerHTML += `
      <li class="flex items-start">
        <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
        <span class="text-slate-300">${factText}</span>
      </li>
    `;
  });
}
function buildComparisonTable() {
  compareBody.innerHTML = "";

  allPlanets.forEach(function (planetItem) {
    var planetKey = planetItem.englishName.toLowerCase();

    var distanceVal = (planetItem.semimajorAxis / 149597870.7).toFixed(2);
    var diameterVal = (planetItem.meanRadius * 2).toLocaleString();
    var massVal = "N/A";
    var orbitVal = (planetItem.sideralOrbit / 365.25).toFixed(1);
    var moonsVal = planetItem.moons ? planetItem.moons.length : 0;

    if (planetItem.mass && planetItem.mass.massValue != null && planetItem.mass.massExponent != null) {
      massVal = ((planetItem.mass.massValue * Math.pow(10, planetItem.mass.massExponent)) / 5.9722e24).toFixed(3);
    }

    var bodyKind = planetTypeMap[planetKey] || "Unknown";
    compareBody.innerHTML += `
      <tr class="hover:bg-slate-800/30 transition-colors">
        <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
          <div class="flex items-center space-x-2 md:space-x-3">
            <div
              class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
              style="background-color: ${planetColorMap[planetKey]}">
            </div>
            <span class="font-semibold text-sm md:text-base whitespace-nowrap">
              ${planetItem.englishName}
            </span>
          </div>
        </td>

        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
          ${distanceVal}
        </td>

        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
          ${diameterVal}
        </td>

        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
          ${massVal}
        </td>

        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
          ${orbitVal.toLocaleString()} Years
        </td>

        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
          ${moonsVal}
        </td>

        <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
          <span class="text-slate-300 text-sm">
            ${bodyKind}
          </span>
        </td>
      </tr>
    `;
  });
}

planetItems.forEach(function (item) {
  item.addEventListener("click", function () {
    var planetKey = item.getAttribute("data-planet-id");

    var currentPlanet = allPlanets.find(function (planetItem) {
      return planetItem.englishName.toLowerCase() === planetKey;
    });

    if (currentPlanet) {
      renderPlanet(currentPlanet);

      document.getElementById("planet-details").scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

//>>>>>>>>>>>>>>>>>>>>>>>>>>>> call function
fetchApod();
fetchLaunches();
fetchPlanets();
