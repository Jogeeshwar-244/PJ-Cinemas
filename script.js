// ==========================================
// PJ-CINEMAS
// MOVIES + OUR THEATRES + NOW SHOWING
// SEATS + OFFERS + PAYMENT + TICKETS
// ==========================================


// ==========================================
// MOVIES
// ==========================================

const movies = [

    {
        id: "dc",
        name: "DC",
        poster: "images/DC.jpg"
    },

    {
        id: "chennai",
        name: "Chennai Love Story",
        poster: "images/chennai love story.jpg"
    },

    {
        id: "korean",
        name: "Korean Kanakaraju",
        poster: "images/korean kanakaraju.jpg"
    },

    {
        id: "odyssey",
        name: "The Odyssey",
        poster: "images/The odyssey.jpg"
    },

    {
        id: "vishwanath",
        name: "Vishwanath and Sons",
        poster: "images/vishwanath and sons.jpg"
    },

    {
        id: "toxic",
        name: "Toxic",
        poster: "images/Toxic.jpg"
    }

];


// ==========================================
// THEATRES
// ==========================================

const theatres = [

    {
        name: "SVC Cinemas",

        screens: [

            {
                screen: 1,
                movie: "DC"
            },

            {
                screen: 2,
                movie: "Chennai Love Story"
            },

            {
                screen: 3,
                movie: "Toxic"
            }

        ]
    },


    {
        name: "PVR INOX",

        screens: [

            {
                screen: 1,
                movie: "Korean Kanakaraju"
            },

            {
                screen: 2,
                movie: "The Odyssey"
            },

            {
                screen: 3,
                movie: "Vishwanath and Sons"
            },

            {
                screen: 4,
                movie: "DC"
            }

        ]
    },


    {
        name: "AMB Cinemas",

        screens: [

            {
                screen: 1,
                movie: "Chennai Love Story"
            },

            {
                screen: 2,
                movie: "Toxic"
            },

            {
                screen: 3,
                movie: "The Odyssey"
            },

            {
                screen: 4,
                movie: "Vishwanath and Sons"
            },

            {
                screen: 5,
                movie: "Korean Kanakaraju"
            }

        ]
    }

];


// ==========================================
// SHOW TIMES
// ==========================================

const showTimes = [

    "10:00 AM",
    "1:00 PM",
    "4:00 PM",
    "7:00 PM"

];


// ==========================================
// TICKET PRICE
// ==========================================

const TICKET_PRICE = 150;


// ==========================================
// YOUR ORIGINAL SEAT CONFIGURATION
// ==========================================

const seatConfigs = {

    1: {
        rows: 10,
        groups: [10,10]
    },

    2: {
        rows: 10,
        groups: [10,10,10]
    },

    3: {
        rows: 10,
        groups: [15]
    },

    4: {
        rows: 10,
        groups: [8,8]
    },

    5: {
        rows: 10,
        groups: [8,12]
    },

    6: {
        rows: 10,
        groups: [10,15]
    },

    7: {
        rows: 10,
        groups: [12,12]
    },

    8: {
        rows: 10,
        groups: [6,10,8]
    },

    9: {
        rows: 10,
        groups: [10,10]
    },

    10: {
        rows: 10,
        groups: [15,10]
    },

    11: {
        rows: 10,
        groups: [8,8,8]
    },

    12: {
        rows: 10,
        groups: [12,15]
    }

};


// ==========================================
// CURRENT BOOKING
// ==========================================

let currentBooking = {

    theatre: "",

    screen: 1,

    movie: "",

    poster: "",

    time: "",

    seats: [],

    total: 0,

    freeTickets: 0,

    payableTickets: 0,

    offer: "No offer",

    foodOffer: "None"

};


let selectedPayment = "";

let generatedOTP = "";

let loggedInMobile = "";

let bookings = [];


// ==========================================
// GET MOVIE
// ==========================================

function getMovie(movieName) {

    return movies.find(
        function(movie) {

            return movie.name === movieName;

        }
    );

}


// ==========================================
// SAFE IMAGE
// ==========================================

function posterHTML(movie, className = "") {

    if (!movie || !movie.poster) {

        return `

            <div
                class="${className} empty-poster"
                aria-label="${movie ? movie.name : "Poster"}"
            ></div>

        `;

    }


    return `

        <img
            class="${className}"
            src="${movie.poster}"
            alt="${movie.name}"
            onerror="
                this.style.display='none';
                this.parentElement.classList.add('empty-poster');
            "
        >

    `;

}


// ==========================================
// HIDE BOOKING PAGES
// ==========================================

function hideSections() {

    const sections = [

        "running-theatres-section",

        "showing-cinemas-section",

        "booking-section",

        "payment-section",

        "ticket-section",

        "my-tickets-section"

    ];


    sections.forEach(
        function(id) {

            const section =
                document.getElementById(id);


            if (section) {

                section.style.display =
                    "none";

            }

        }
    );

}


// ==========================================
// HOME SELECT THEATRE
// ==========================================

function showTheatres() {

    hideSections();


    const section =
        document.getElementById(
            "theatres"
        );


    section.scrollIntoView({

        behavior: "smooth"

    });

}


// ==========================================
// SCROLL NOW SHOWING
// ==========================================

function scrollToNowShowing() {

    hideSections();


    const section =
        document.getElementById(
            "now-showing"
        );


    section.scrollIntoView({

        behavior: "smooth"

    });

}


// ==========================================
// CREATE MOVIE CARDS
// ==========================================

function createMovieCards() {

    const grid =
        document.getElementById(
            "movieGrid"
        );


    grid.innerHTML = "";


    movies.forEach(
        function(movie) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "movie-card";


            const poster =
                movie.poster
                    ? `
                        <img
                            src="${movie.poster}"
                            alt="${movie.name}"
                            onerror="
                                this.style.display='none';
                                this.parentElement.classList.add('empty-poster');
                            "
                        >
                    `
                    : `
                        <div
                            class="movie-card-empty"
                            style="
                                height:360px;
                                background:
                                linear-gradient(
                                    145deg,
                                    #242143,
                                    #312952
                                );
                            "
                        >
                        </div>
                    `;


            card.innerHTML = `

                ${poster}


                <div class="movie-info">

                    <h3>
                        ${movie.name}
                    </h3>


                    <p>
                        Movie Experience
                    </p>


                    <div class="price">
                        ₹${TICKET_PRICE} / Ticket
                    </div>


                    <div class="showtimes-title">
                        Show Times
                    </div>


                    <div
                        class="showtimes"
                        id="times-${movie.id}"
                    >
                    </div>


                    <button
                        type="button"
                        class="book-now"
                        onclick="
                            bookMovieDirect(
                                '${movie.name.replace(/'/g, "\\'")}'
                            )
                        "
                    >
                        Book Now
                    </button>

                </div>

            `;


            grid.appendChild(card);


            const timeContainer =
                document.getElementById(
                    "times-" +
                    movie.id
                );


            showTimes.forEach(
                function(time) {

                    const button =
                        document.createElement(
                            "button"
                        );


                    button.type =
                        "button";


                    button.textContent =
                        time;


                    button.addEventListener(
                        "click",
                        function() {

                            openRunningTheatres(
                                movie.name
                            );

                        }
                    );


                    timeContainer.appendChild(
                        button
                    );

                }
            );

        }
    );

}


// ==========================================
// BOOK NOW FROM NOW SHOWING
// ==========================================

function bookMovieDirect(movieName) {

    const movie =
        getMovie(movieName);


    if (!movie) {

        alert(
            "Movie not found."
        );

        return;

    }


    openRunningTheatres(
        movieName
    );

}


// ==========================================
// SHOW RUNNING THEATRES
// ==========================================

function openRunningTheatres(
    movieName
) {

    const movie =
        getMovie(movieName);


    if (!movie) {

        return;

    }


    hideSections();


    const section =
        document.getElementById(
            "running-theatres-section"
        );


    const info =
        document.getElementById(
            "runningMovieInfo"
        );


    const container =
        document.getElementById(
            "runningTheatresContainer"
        );


    section.style.display =
        "block";


    info.innerHTML = `

        ${movie.poster
            ? `
                <img
                    src="${movie.poster}"
                    alt="${movie.name}"
                    onerror="this.style.display='none';"
                >
            `
            : `
                <div
                    style="
                        width:150px;
                        height:220px;
                        margin:0 auto 15px;
                        border-radius:12px;
                        background:
                        linear-gradient(
                            145deg,
                            #242143,
                            #312952
                        );
                    "
                ></div>
            `
        }


        <h3>
            ${movie.name}
        </h3>


        <p>
            Theatres currently running this movie
        </p>

    `;


    container.innerHTML = "";


    let found = false;

    let globalScreen = 1;


    theatres.forEach(
        function(theatre) {

            theatre.screens.forEach(
                function(screen) {

                    if (
                        screen.movie ===
                        movieName
                    ) {

                        found = true;


                        const card =
                            document.createElement(
                                "div"
                            );


                        card.className =
                            "running-theatre-card";


                        card.innerHTML = `

                            <h3>
                                ${theatre.name}
                            </h3>


                            <p>
                                Screen ${screen.screen}
                            </p>


                            <p>
                                ${movieName}
                            </p>


                            <button
                                type="button"
                                class="running-theatre-button"
                                onclick="
                                    selectRunningTheatre(
                                        '${theatre.name.replace(/'/g, "\\'")}',
                                        ${screen.screen},
                                        '${movieName.replace(/'/g, "\\'")}',
                                        ${globalScreen}
                                    )
                                "
                            >
                                Select Theatre
                            </button>

                        `;


                        container.appendChild(
                            card
                        );

                    }


                    globalScreen++;

                }
            );

        }
    );


    if (!found) {

        container.innerHTML = `

            <div class="no-tickets">
                This movie is not currently running
                in any theatre.
            </div>

        `;

    }


    section.scrollIntoView({

        behavior: "smooth"

    });

}


// ==========================================
// SELECT RUNNING THEATRE
// ==========================================

function selectRunningTheatre(
    theatreName,
    screenNumber,
    movieName,
    globalScreen
) {

    const movie =
        getMovie(movieName);


    if (!movie) {

        return;

    }


    currentBooking.theatre =
        theatreName;


    currentBooking.screen =
        screenNumber;


    currentBooking.movie =
        movieName;


    currentBooking.poster =
        movie.poster;


    currentBooking.time =
        "";


    showShowingCinemas(
        theatreName,
        screenNumber,
        movieName,
        movie.poster,
        globalScreen
    );

}


// ==========================================
// CREATE OUR THEATRES
// ==========================================

function createTheatres() {

    const container =
        document.getElementById(
            "theatreContainer"
        );


    container.innerHTML = "";


    let globalScreen = 1;


    theatres.forEach(
        function(theatre) {

            const theatreCard =
                document.createElement(
                    "div"
                );


            theatreCard.className =
                "theatre-card";


            let screensHTML = "";


            theatre.screens.forEach(
                function(screen) {

                    const movie =
                        getMovie(
                            screen.movie
                        );


                    if (!movie) {

                        return;

                    }


                    const theatreName =
                        theatre.name.replace(
                            /'/g,
                            "\\'"
                        );


                    const movieName =
                        screen.movie.replace(
                            /'/g,
                            "\\'"
                        );


                    let posterHTMLContent;


                    if (movie.poster) {

                        posterHTMLContent = `

                            <img
                                src="${movie.poster}"
                                alt="${movie.name}"
                                onerror="
                                    this.style.display='none';
                                "
                            >

                        `;

                    }
                    else {

                        posterHTMLContent = "";

                    }


                    screensHTML += `

                        <div class="screen-card">

                            <h4>
                                Screen ${screen.screen}
                            </h4>


                            <div class="theatre-movie-select">

                                <div class="theatre-movie-poster">

                                    ${posterHTMLContent}

                                </div>


                                <button
                                    type="button"
                                    class="select-movie-button"
                                    onclick="
                                        selectTheatreMovie(
                                            '${theatreName}',
                                            ${screen.screen},
                                            '${movieName}',
                                            ${globalScreen}
                                        )
                                    "
                                >
                                    Select Movie
                                </button>

                            </div>

                        </div>

                    `;


                    globalScreen++;

                }
            );


            theatreCard.innerHTML = `

                <h3>
                    ${theatre.name}
                </h3>

                ${screensHTML}

            `;


            container.appendChild(
                theatreCard
            );

        }
    );

}


// ==========================================
// SELECT MOVIE FROM OUR THEATRES
// ==========================================
// THIS GOES TO NOW SHOWING
// WITH POSTER + TIMINGS + BOOK NOW
// ==========================================

function selectTheatreMovie(
    theatreName,
    screenNumber,
    movieName,
    globalScreen
) {

    const movie =
        getMovie(movieName);


    if (!movie) {

        return;

    }


    currentBooking.theatre =
        theatreName;


    currentBooking.screen =
        screenNumber;


    currentBooking.movie =
        movieName;


    currentBooking.poster =
        movie.poster;


    showShowingCinemas(
        theatreName,
        screenNumber,
        movieName,
        movie.poster,
        globalScreen
    );

}


// ==========================================
// NOW SHOWING
// ==========================================

function showShowingCinemas(
    theatreName,
    screenNumber,
    movieName,
    poster,
    globalScreen
) {

    hideSections();


    const section =
        document.getElementById(
            "showing-cinemas-section"
        );


    const info =
        document.getElementById(
            "selectedCinemaInfo"
        );


    const container =
        document.getElementById(
            "showingCinemaContainer"
        );


    section.style.display =
        "block";


    info.innerHTML = `

        ${
            poster
                ? `
                    <img
                        src="${poster}"
                        alt="${movieName}"
                        onerror="this.style.display='none';"
                    >
                `
                : `
                    <div
                        style="
                            width:150px;
                            height:220px;
                            margin:0 auto 15px;
                            border-radius:12px;
                            background:
                            linear-gradient(
                                145deg,
                                #242143,
                                #312952
                            );
                        "
                    ></div>
                `
        }


        <h3>
            ${movieName}
        </h3>


        <p>
            Theatre: ${theatreName}
        </p>


        <p>
            Screen: ${screenNumber}
        </p>

    `;


    container.innerHTML = "";


    const card =
        document.createElement(
            "div"
        );


    card.className =
        "showing-cinema-card";


    let buttonsHTML = "";


    showTimes.forEach(
        function(time) {

            buttonsHTML += `

                <button
                    type="button"
                    onclick="
                        bookShowingTime(
                            '${theatreName.replace(/'/g, "\\'")}',
                            ${screenNumber},
                            '${movieName.replace(/'/g, "\\'")}',
                            '${poster.replace(/'/g, "\\'")}',
                            ${globalScreen},
                            '${time}'
                        )
                    "
                >
                    ${time}
                </button>

            `;

        }
    );


    card.innerHTML = `

        <h3>
            ${theatreName} -
            Screen ${screenNumber}
        </h3>


        <div class="show-time-list">

            ${buttonsHTML}

        </div>


        <button
            type="button"
            class="book-now"
            style="
                max-width:300px;
                margin-top:25px;
            "
            onclick="
                bookShowingTime(
                    '${theatreName.replace(/'/g, "\\'")}',
                    ${screenNumber},
                    '${movieName.replace(/'/g, "\\'")}',
                    '${poster.replace(/'/g, "\\'")}',
                    ${globalScreen},
                    '${showTimes[0]}'
                )
            "
        >
            Book Now
        </button>

    `;


    container.appendChild(
        card
    );


    section.scrollIntoView({

        behavior: "smooth"

    });

}


// ==========================================
// SELECT SHOW TIME
// ==========================================

function bookShowingTime(
    theatreName,
    screenNumber,
    movieName,
    poster,
    globalScreen,
    time
) {

    openBooking(
        theatreName,
        screenNumber,
        movieName,
        poster,
        globalScreen,
        time
    );

}


// ==========================================
// OPEN SEATS
// ==========================================

function openBooking(
    theatreName,
    screenNumber,
    movieName,
    poster,
    globalScreen,
    time
) {

    hideSections();


    const section =
        document.getElementById(
            "booking-section"
        );


    section.style.display =
        "block";


    document.getElementById(
        "bookingMovieName"
    ).textContent =
        movieName;


    document.getElementById(
        "bookingTheatreName"
    ).textContent =
        theatreName;


    document.getElementById(
        "bookingScreenName"
    ).textContent =
        "SCREEN " +
        screenNumber;


    document.getElementById(
        "bookingTimeName"
    ).textContent =
        time;


    currentBooking = {

        theatre:
            theatreName,

        screen:
            screenNumber,

        movie:
            movieName,

        poster:
            poster,

        time:
            time,

        seats: [],

        total: 0,

        freeTickets: 0,

        payableTickets: 0,

        offer: "No offer",

        foodOffer: "None"

    };


    createSeats(
        globalScreen
    );


    updateBookingSummary();


    section.scrollIntoView({

        behavior: "smooth"

    });

}


// ==========================================
// CREATE SEATS
// ==========================================
// YOUR ORIGINAL CONFIGURATION IS PRESERVED
// ==========================================

function createSeats(
    globalScreen
) {

    const container =
        document.getElementById(
            "seatsContainer"
        );


    container.innerHTML = "";


    const config =
        seatConfigs[
            globalScreen
        ] ||
        seatConfigs[1];


    for (
        let row = 0;
        row < config.rows;
        row++
    ) {

        const rowDiv =
            document.createElement(
                "div"
            );


        rowDiv.className =
            "seat-row";


        const rowLetter =
            String.fromCharCode(
                65 + row
            );


        const label =
            document.createElement(
                "div"
            );


        label.className =
            "row-label";


        label.textContent =
            rowLetter;


        rowDiv.appendChild(
            label
        );


        let seatNumber = 1;


        config.groups.forEach(
            function(
                groupSize,
                groupIndex
            ) {

                for (
                    let i = 0;
                    i < groupSize;
                    i++
                ) {

                    const seat =
                        document.createElement(
                            "button"
                        );


                    seat.type =
                        "button";


                    seat.className =
                        "seat available-seat";


                    seat.textContent =
                        rowLetter +
                        seatNumber;


                    if (
                        Math.random() <
                        0.15
                    ) {

                        seat.className =
                            "seat unavailable-seat";

                    }


                    seat.addEventListener(
                        "click",
                        function() {

                            if (
                                seat.classList.contains(
                                    "unavailable-seat"
                                )
                            ) {

                                return;

                            }


                            seat.classList.toggle(
                                "selected-seat"
                            );


                            updateBookingSummary();

                        }
                    );


                    rowDiv.appendChild(
                        seat
                    );


                    seatNumber++;

                }


                if (
                    groupIndex <
                    config.groups.length - 1
                ) {

                    const walkway =
                        document.createElement(
                            "div"
                        );


                    walkway.className =
                        "walkway";


                    rowDiv.appendChild(
                        walkway
                    );

                }

            }
        );


        container.appendChild(
            rowDiv
        );

    }

}


// ==========================================
// CALCULATE OFFER
// ==========================================

function calculateOffer(
    ticketCount
) {

    let freeTickets = 0;

    let payableTickets =
        ticketCount;

    let offer =
        "No offer";

    let foodOffer =
        "None";


    if (
        ticketCount >= 5
    ) {

        freeTickets = 0;

        payableTickets =
            ticketCount;

        offer =
            "Book 5 tickets - Large Popcorn + Cool Drink FREE";

        foodOffer =
            "1 Large Popcorn + 1 Cool Drink FREE";

    }


    else if (
        ticketCount >= 3
    ) {

        freeTickets = 1;

        payableTickets =
            ticketCount - 1;

        offer =
            "Book 3 tickets - 1 Ticket FREE";

        foodOffer =
            "None";

    }


    return {

        freeTickets:
            freeTickets,

        payableTickets:
            payableTickets,

        offer:
            offer,

        foodOffer:
            foodOffer

    };

}


// ==========================================
// UPDATE BOOKING SUMMARY
// ==========================================

function updateBookingSummary() {

    const selected =
        document.querySelectorAll(
            "#seatsContainer .selected-seat"
        );


    const seats =
        Array.from(
            selected
        ).map(
            function(seat) {

                return seat.textContent;

            }
        );


    const count =
        seats.length;


    const offer =
        calculateOffer(
            count
        );


    const total =
        offer.payableTickets *
        TICKET_PRICE;


    currentBooking.seats =
        seats;


    currentBooking.total =
        total;


    currentBooking.freeTickets =
        offer.freeTickets;


    currentBooking.payableTickets =
        offer.payableTickets;


    currentBooking.offer =
        offer.offer;


    currentBooking.foodOffer =
        offer.foodOffer;


    document.getElementById(
        "selectedSeats"
    ).textContent =

        count > 0
            ? seats.join(", ")
            : "None";


    document.getElementById(
        "ticketCount"
    ).textContent =
        count;


    document.getElementById(
        "freeTicketCount"
    ).textContent =
        offer.freeTickets;


    document.getElementById(
        "payableTicketCount"
    ).textContent =
        offer.payableTickets;


    document.getElementById(
        "selectedOffer"
    ).textContent =
        offer.offer;


    document.getElementById(
        "foodOffer"
    ).textContent =
        offer.foodOffer;


    document.getElementById(
        "totalPrice"
    ).textContent =
        total;


    const offerBox =
        document.getElementById(
            "bookingOffer"
        );


    if (
        count >= 5
    ) {

        offerBox.className =
            "booking-offer active-offer";


        offerBox.innerHTML =

            "🎉 OFFER APPLIED: " +
            "1 Large Popcorn + 1 Cool Drink FREE!";

    }


    else if (
        count >= 3
    ) {

        offerBox.className =
            "booking-offer active-offer";


        offerBox.innerHTML =

            "🎉 OFFER APPLIED: " +
            "1 Ticket FREE!";

    }


    else {

        offerBox.className =
            "booking-offer no-offer";


        offerBox.innerHTML =

            "Book 3 tickets for 1 FREE ticket, " +
            "or 5 tickets for FREE popcorn + cool drink.";

    }

}


// ==========================================
// CONTINUE TO PAYMENT
// ==========================================

function continueBooking() {

    const selected =
        document.querySelectorAll(
            "#seatsContainer .selected-seat"
        );


    if (
        selected.length === 0
    ) {

        alert(
            "Please select at least one seat."
        );

        return;

    }


    updateBookingSummary();


    hideSections();


    const payment =
        document.getElementById(
            "payment-section"
        );


    payment.style.display =
        "block";


    document.getElementById(
        "paymentTotal"
    ).textContent =
        "₹" +
        currentBooking.total;


    document.getElementById(
        "paymentOfferSummary"
    ).innerHTML = `

        ${currentBooking.offer}

        <br>

        ${currentBooking.foodOffer}

    `;


    payment.scrollIntoView({

        behavior: "smooth"

    });

}


// ==========================================
// PAYMENT SELECTION
// ==========================================

function selectPayment(
    button,
    method
) {

    document
        .querySelectorAll(
            ".payment-options button"
        )
        .forEach(
            function(btn) {

                btn.classList.remove(
                    "selected-payment"
                );

            }
        );


    button.classList.add(
        "selected-payment"
    );


    selectedPayment =
        method;

}


// ==========================================
// MAKE PAYMENT
// ==========================================

function makePayment() {

    if (
        !selectedPayment
    ) {

        alert(
            "Please select a payment method."
        );

        return;

    }


    const ticket = {

        movie:
            currentBooking.movie,

        poster:
            currentBooking.poster,

        theatre:
            currentBooking.theatre,

        screen:
            currentBooking.screen,

        time:
            currentBooking.time,

        seats:
            currentBooking.seats,

        total:
            currentBooking.total,

        freeTickets:
            currentBooking.freeTickets,

        payableTickets:
            currentBooking.payableTickets,

        offer:
            currentBooking.offer,

        foodOffer:
            currentBooking.foodOffer,

        payment:
            selectedPayment,

        mobile:
            loggedInMobile

    };


    bookings.push(
        ticket
    );


    hideSections();


    showTicket(
        ticket
    );


    selectedPayment = "";


    alert(
        "Payment successful!"
    );

}


// ==========================================
// SHOW TICKET
// ==========================================

function showTicket(
    ticket
) {

    const section =
        document.getElementById(
            "ticket-section"
        );


    const container =
        document.getElementById(
            "ticketContainer"
        );


    section.style.display =
        "block";


    const index =
        bookings.length - 1;


    container.innerHTML = `

        <div class="ticket-card">

            <div class="ticket-details">

                <h3>
                    ${ticket.movie}
                </h3>


                <p>
                    <strong>
                        Theatre:
                    </strong>

                    ${ticket.theatre}
                </p>


                <p>
                    <strong>
                        Screen:
                    </strong>

                    ${ticket.screen}
                </p>


                <p>
                    <strong>
                        Show Time:
                    </strong>

                    ${ticket.time}
                </p>


                <p>
                    <strong>
                        Tickets:
                    </strong>

                    ${ticket.seats.join(", ")}
                </p>


                <p>
                    <strong>
                        Ticket Count:
                    </strong>

                    ${ticket.seats.length}
                </p>


                <p>
                    <strong>
                        Offer:
                    </strong>

                    ${ticket.offer}
                </p>


                <p>
                    <strong>
                        Food Offer:
                    </strong>

                    ${ticket.foodOffer}
                </p>


                <p>
                    <strong>
                        Payment:
                    </strong>

                    ${ticket.payment}
                </p>


                <p>
                    <strong>
                        Total Paid:
                    </strong>

                    ₹${ticket.total}
                </p>


                <button
                    type="button"
                    class="ticket-share"
                    onclick="
                        shareTicket(
                            ${index}
                        )
                    "
                >
                    🟢 Share Ticket on WhatsApp
                </button>

            </div>


            <div class="ticket-poster">

                ${
                    ticket.poster
                        ? `
                            <img
                                src="${ticket.poster}"
                                alt="${ticket.movie}"
                            >
                        `
                        : `
                            <div
                                style="
                                    width:100%;
                                    height:310px;
                                    border-radius:12px;
                                    background:
                                    linear-gradient(
                                        145deg,
                                        #242143,
                                        #312952
                                    );
                                "
                            ></div>
                        `
                }

            </div>

        </div>

    `;


    section.scrollIntoView({

        behavior: "smooth"

    });

}


// ==========================================
// MY TICKETS
// ==========================================

function showMyTickets() {

    if (
        !loggedInMobile
    ) {

        openLogin();

        return;

    }


    hideSections();


    const section =
        document.getElementById(
            "my-tickets-section"
        );


    const container =
        document.getElementById(
            "myTicketsContainer"
        );


    section.style.display =
        "block";


    container.innerHTML =
        "";


    if (
        bookings.length === 0
    ) {

        container.innerHTML = `

            <div class="no-tickets">
                You have no booked tickets yet.
            </div>

        `;

    }


    bookings.forEach(
        function(
            ticket,
            index
        ) {

            container.innerHTML += `

                <div class="my-ticket-card">

                    <div class="my-ticket-poster">

                        ${
                            ticket.poster
                                ? `
                                    <img
                                        src="${ticket.poster}"
                                        alt="${ticket.movie}"
                                    >
                                `
                                : `
                                    <div
                                        style="
                                            width:100px;
                                            height:140px;
                                            border-radius:9px;
                                            background:
                                            linear-gradient(
                                                145deg,
                                                #242143,
                                                #312952
                                            );
                                        "
                                    ></div>
                                `
                        }

                    </div>


                    <div class="my-ticket-info">

                        <h3>
                            ${ticket.movie}
                        </h3>


                        <p>
                            Theatre:
                            ${ticket.theatre}
                        </p>


                        <p>
                            Screen:
                            ${ticket.screen}
                        </p>


                        <p>
                            Show Time:
                            ${ticket.time}
                        </p>


                        <p>
                            Tickets:
                            ${ticket.seats.join(", ")}
                        </p>


                        <p>
                            Offer:
                            ${ticket.offer}
                        </p>


                        <p>
                            Food:
                            ${ticket.foodOffer}
                        </p>


                        <p>
                            Total:
                            ₹${ticket.total}
                        </p>

                    </div>


                    <button
                        type="button"
                        class="my-ticket-share"
                        onclick="
                            shareTicket(
                                ${index}
                            )
                        "
                    >
                        🟢
                    </button>

                </div>

            `;

        }
    );


    section.scrollIntoView({

        behavior: "smooth"

    });

}


// ==========================================
// WHATSAPP
// ==========================================

function shareTicket(
    ticketIndex
) {

    const ticket =
        bookings[ticketIndex];


    if (!ticket) {

        return;

    }


    if (!loggedInMobile) {

        alert(
            "Please login first."
        );

        return;

    }


    const message =

        "🎬 PJ-Cinemas Ticket\n\n" +

        "Movie: " +
        ticket.movie +
        "\n" +

        "Theatre: " +
        ticket.theatre +
        "\n" +

        "Screen: " +
        ticket.screen +
        "\n" +

        "Show Time: " +
        ticket.time +
        "\n" +

        "Tickets: " +
        ticket.seats.join(", ") +
        "\n" +

        "Offer: " +
        ticket.offer +
        "\n" +

        "Food Offer: " +
        ticket.foodOffer +
        "\n" +

        "Total: ₹" +
        ticket.total +
        "\n\n" +

        "PJ-Cinemas 🎟️";


    const whatsappURL =

        "https://wa.me/91" +

        loggedInMobile +

        "?text=" +

        encodeURIComponent(
            message
        );


    window.open(
        whatsappURL,
        "_blank"
    );

}


// ==========================================
// LOGIN
// ==========================================

function openLogin() {

    document.getElementById(
        "loginOverlay"
    ).style.display =
        "flex";

}


function closeLogin() {

    document.getElementById(
        "loginOverlay"
    ).style.display =
        "none";

}


// ==========================================
// SEND OTP
// ==========================================

function sendOTP() {

    const mobile =
        document.getElementById(
            "loginMobile"
        );


    const message =
        document.getElementById(
            "login-message"
        );


    const number =
        mobile.value.trim();


    if (
        !/^[0-9]{10}$/.test(
            number
        )
    ) {

        message.textContent =
            "Please enter a valid 10-digit mobile number.";

        return;

    }


    generatedOTP =
        "123456";


    loggedInMobile =
        number;


    document.getElementById(
        "mobile-step"
    ).style.display =
        "none";


    document.getElementById(
        "otp-step"
    ).style.display =
        "block";


    message.textContent =
        "Your demo OTP is 123456";

}


// ==========================================
// VERIFY OTP
// ==========================================

function verifyOTP() {

    const otp =
        document.getElementById(
            "loginOTP"
        ).value.trim();


    const message =
        document.getElementById(
            "login-message"
        );


    if (
        otp !== generatedOTP
    ) {

        message.textContent =
            "Incorrect OTP. Please try again.";

        return;

    }


    message.textContent =
        "✓ Login successful!";


    document.getElementById(
        "loginButton"
    ).textContent =
        "Logged In";


    document.getElementById(
        "loginButton"
    ).style.pointerEvents =
        "none";


    document.getElementById(
        "myTicketsLink"
    );


    document.getElementById(
        "profileIcon"
    ).style.display =
        "flex";


    setTimeout(
        function() {

            closeLogin();

        },
        1000
    );

}


// ==========================================
// PAGE LOAD
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        createMovieCards();

        createTheatres();

    }
);