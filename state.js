// state.js
window.appState = {
  navigationLinks: [
    {
      id: "001",
      name: "Dashboard",
      href: "#",
      icon: `  <svg
          class="size-4"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
      >
          <g class="oi-masonry[dashboard]">
              <rect
                  class="oi-box"
                  x="3"
                  y="3"
                  width="7"
                  height="9"
                  rx="1"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <rect
                  class="oi-box"
                  x="14"
                  y="12"
                  width="7"
                  height="9"
                  rx="1"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <rect
                  class="oi-box"
                  x="3"
                  y="16"
                  width="7"
                  height="5"
                  rx="1"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <rect
                  class="oi-box"
                  x="14"
                  y="3"
                  width="7"
                  height="5"
                  rx="1"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
          </g>
      </svg>`,
    },
    {
      id: "002",
      name: "Arrivals",
      href: "#",
      icon: ` <svg
          class="size-4"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
      >
          <g class="oi-log-in">
              <path
                  class="oi-line"
                  d="M15 12H3.00001"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-incomplete-triangle"
                  d="M11 16L15 12L11 8"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-vector"
                  d="M14 20H19C19.5523 20 20 19.5523 20 19V5C20 4.44771 19.5523 4 19 4H14"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
          </g>
      </svg>`,
    },
    {
      id: "003",
      name: "Reservations",
      href: "#",
      icon: `<svg
          class="size-4"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
      >
          <g class="oi-calendar-check">
              <path
                  class="oi-vector"
                  d="M4 6C4 5.44772 4.44772 5 5 5H19C19.5523 5 20 5.44772 20 6V19C20 19.5523 19.5523 20 19 20H5C4.44772 20 4 19.5523 4 19V6Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-line"
                  d="M9 7L9 3"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-line"
                  d="M4 10L20 10"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-line"
                  d="M15 7L15 3"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-vector"
                  d="M9 15L11 17L15 13"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
          </g>
      </svg>`,
    },
    {
      id: "004",
      name: "Departures",
      href: "#",
      icon: `<svg
          class="size-4"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
      >
          <g class="oi-log-out">
              <path
                  class="oi-line"
                  d="M21 12H9.00001"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-incomplete-triangle"
                  d="M17 16L21 12L17 8"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-vector"
                  d="M10 20H5.00002C4.44773 20 4.00002 19.5523 4.00002 19L4.00002 5C4.00002 4.44771 4.44773 4 5.00002 4H10"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
          </g>
      </svg>`,
    },
    {
      id: "005",
      name: "Room Planner",
      href: "#",
      icon: ` <svg
          class="size-4"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
      >
          <g class="oi-bedroom">
              <path
                  class="oi-vector"
                  d="M21 16V14C21 12.8954 20.1046 12 19 12H5C3.89543 12 3 12.8954 3 14V16M21 16H3M21 16V18.5M3 16V18.5"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-vector"
                  d="M5 9C5 7.89543 5.89543 7 7 7H9C10.1046 7 11 7.89543 11 9V12H5V9Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-vector"
                  d="M13 9C13 7.89543 13.8954 7 15 7H17C18.1046 7 19 7.89543 19 9V12H13V9Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
          </g>
      </svg>`,
    },
    {
      id: "006",
      name: "Reports",
      href: "#",
      icon: `<svg
          class="size-4"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
      >
          <g class="oi-document">
              <path
                  class="oi-box"
                  d="M5 4C5 3.44772 5.44772 3 6 3H14L19 8V20C19 20.5523 18.5523 21 18 21H6C5.44772 21 5 20.5523 5 20V4Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-line"
                  d="M13 3V9H19"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-line"
                  d="M15 13L9 13"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-line"
                  d="M15 17L9 17"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
          </g>
      </svg>`,
    },
    {
      id: "007",
      name: "Financial Operations",
      href: "#",
      icon: ` <svg
          class="size-4"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
      >
          <g class="oi-bills">
              <path
                  class="oi-vector"
                  d="M5 15V18C5 18.5523 5.44772 19 6 19H20C20.5523 19 21 18.5523 21 18V10C21 9.44772 20.5523 9 20 9H19"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-box"
                  d="M18 5C18.5523 5 19 5.44772 19 6V14C19 14.5523 18.5523 15 18 15H4C3.44772 15 3 14.5523 3 14V6C3 5.44772 3.44772 5 4 5H18Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <path
                  class="oi-fill"
                  d="M14.5 13L17 13L17 10.5L14.5 13Z"
                  fill="#525252"
              />
              <path
                  class="oi-fill"
                  d="M7.5 13L5 13L5 10.5L7.5 13Z"
                  fill="#525252"
              />
              <path
                  class="oi-fill"
                  d="M14.5 7L17 7L17 9.5L14.5 7Z"
                  fill="#525252"
              />
              <path
                  class="oi-fill"
                  d="M7.5 7L5 7L5 9.5L7.5 7Z"
                  fill="#525252"
              />
              <circle
                  class="oi-ellipse"
                  cx="11"
                  cy="10"
                  r="1.5"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
          </g>
      </svg>`,
    },
    {
      id: "008",
      name: "Guests",
      href: "#",
      icon: `<svg
          class="size-4"
           	width="24"
           	height="24"
           	viewBox="0 0 24 24"
           	fill="none"
           	xmlns="http://www.w3.org/2000/svg"
                  >
           	<g class="oi-users[group,people,persons]">
            		<path
           			class="oi-vector"
           			d="M21 21V19C21 17.5195 20.1956 16.2268 19 15.5352"
           			stroke="currentColor"
           			stroke-width="1.5"
           			stroke-linecap="round"
           			stroke-linejoin="round"
            		/>
            		<path
           			class="oi-vector"
           			d="M17 21V19C17 16.7909 15.2091 15 13 15H7C4.79086 15 3 16.7909 3 19V21"
           			stroke="currentColor"
           			stroke-width="1.5"
           			stroke-linecap="round"
           			stroke-linejoin="round"
            		/>
            		<path
           			class="oi-vector"
           			d="M16 10.4649C17.1956 9.77328 18 8.48059 18 7.00003C18 5.51946 17.1956 4.22678 16 3.53516"
           			stroke="currentColor"
           			stroke-width="1.5"
           			stroke-linecap="round"
           			stroke-linejoin="round"
            		/>
            		<path
           			class="oi-ellipse"
           			d="M10 11C12.2091 11 14 9.20914 14 7C14 4.79086 12.2091 3 10 3C7.79086 3 6 4.79086 6 7C6 9.20914 7.79086 11 10 11Z"
           			stroke="currentColor"
           			stroke-width="1.5"
           			stroke-linecap="round"
           			stroke-linejoin="round"
            		/>
           	</g>
      </svg>`,
    },
  ],
  statuses: [
    {
      name: "Arrivals",
      count: 20,
      id: 1,
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 12H3"/><path d="M11 16L15 12L11 8"/><path d="M14 20H19C19.5523 20 20 19.5523 20 19V5C20 4.44771 19.5523 4 19 4H14"/></svg>`,
    },
    {
      name: "In house guests",
      count: 13,
      id: 2,
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g class="oi-user-check[people,person]">
                    <path
                        class="oi-ellipse"
                        d="M10.5 11C12.7091 11 14.5 9.20914 14.5 7C14.5 4.79086 12.7091 3 10.5 3C8.29086 3 6.5 4.79086 6.5 7C6.5 9.20914 8.29086 11 10.5 11Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                    <path
                        class="oi-vector"
                        d="M15 19L17 21L21 17"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                    <path
                        class="oi-vector"
                        d="M3 21V19C3 16.7909 4.79086 15 7 15H15"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </g>
            </svg>`,
    },
    {
      name: "Departures",
      count: 7,
      id: 3,
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g class="oi-log-out">
                    <path
                        class="oi-line"
                        d="M21 12H9.00001"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                    <path
                        class="oi-incomplete-triangle"
                        d="M17 16L21 12L17 8"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                    <path
                        class="oi-vector"
                        d="M10 20H5.00002C4.44773 20 4.00002 19.5523 4.00002 19L4.00002 5C4.00002 4.44771 4.44773 4 5.00002 4H10"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </g>
            </svg>`,
    },
    {
      name: "Birthdays in house",
      count: 1,
      id: 4,
      icon: `<svg width="24"
                 	height="24"
                 	viewBox="0 0 24 24"
                 	fill="none"
                 	xmlns="http://www.w3.org/2000/svg"
                                          >
                 	<g class="oi-gift">
                  		<path
                 			class="oi-vector"
                 			d="M19.2002 12V21H4.80017V12"
                 			stroke="currentColor"
                 			stroke-width="1.5"
                 			stroke-linecap="round"
                 			stroke-linejoin="round"
                  		/>
                  		<path
                 			class="oi-vector"
                 			d="M21.0004 7.5H3.00037V12H21.0004V7.5Z"
                 			stroke="currentColor"
                 			stroke-width="1.5"
                 			stroke-linecap="round"
                 			stroke-linejoin="round"
                  		/>
                  		<path
                 			class="oi-line"
                 			d="M12.0001 21V7"
                 			stroke="currentColor"
                 			stroke-width="1.5"
                 			stroke-linecap="round"
                 			stroke-linejoin="round"
                  		/>
                  		<path
                 			class="oi-vector"
                 			d="M12.0003 7.5H7.95032C7.35358 7.5 6.78128 7.26295 6.35933 6.84099C5.93737 6.41903 5.70032 5.84674 5.70032 5.25C5.70032 4.65326 5.93737 4.08097 6.35933 3.65901C6.78128 3.23705 7.35358 3 7.95032 3C11.1003 3 12.0003 7.5 12.0003 7.5Z"
                 			stroke="currentColor"
                 			stroke-width="1.5"
                 			stroke-linecap="round"
                 			stroke-linejoin="round"
                  		/>
                  		<path
                 			class="oi-vector"
                 			d="M12.0001 7.5H16.0501C16.6469 7.5 17.2192 7.26295 17.6411 6.84099C18.0631 6.41903 18.3001 5.84674 18.3001 5.25C18.3001 4.65326 18.0631 4.08097 17.6411 3.65901C17.2192 3.23705 16.6469 3 16.0501 3C12.9001 3 12.0001 7.5 12.0001 7.5Z"
                 			stroke="currentColor"
                 			stroke-width="1.5"
                 			stroke-linecap="round"
                 			stroke-linejoin="round"
                  		/>
                 	</g>
                  </svg>`,
    },
    {
      name: "Queueing",
      count: 2,
      id: 5,
      icon: `<svg
                 	width="24"
                 	height="24"
                 	viewBox="0 0 24 24"
                 	fill="none"
                 	xmlns="http://www.w3.org/2000/svg"
                                          >
                 	<g class="oi-user-wait[waiting]">
                  		<path
                 			class="oi-ellipse"
                 			d="M10.5 11C12.7091 11 14.5 9.20914 14.5 7C14.5 4.79086 12.7091 3 10.5 3C8.29086 3 6.5 4.79086 6.5 7C6.5 9.20914 8.29086 11 10.5 11Z"
                 			stroke="currentColor"
                 			stroke-width="1.5"
                 			stroke-linecap="round"
                 			stroke-linejoin="round"
                  		/>
                  		<path
                 			class="oi-vector"
                 			d="M3 21V19C3 16.7909 4.79086 15 7 15H11"
                 			stroke="currentColor"
                 			stroke-width="1.5"
                 			stroke-linecap="round"
                  		/>
                  		<path
                 			class="oi-vector"
                 			d="M19 18H18V17"
                 			stroke="currentColor"
                 			stroke-width="1.5"
                 			stroke-miterlimit="10"
                 			stroke-linecap="round"
                 			stroke-linejoin="round"
                  		/>
                  		<circle
                 			class="oi-ellipse"
                 			cx="18"
                 			cy="18"
                 			r="4"
                 			stroke="currentColor"
                 			stroke-width="1.5"
                  		/>
                 	</g>
                                          </svg>`,
    },
  ],
  roomsOverview: [
    {
      label: "Available",
      count: 42,
      icon: `<svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M24 28.5H33"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M24 3V9"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M28.5 24V33"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M31.5 18.897V9C31.5 8.20435 31.1839 7.44129 30.6213 6.87868C30.0587 6.31607 29.2956 6 28.5 6H7.5C6.70435 6 5.94129 6.31607 5.37868 6.87868C4.81607 7.44129 4.5 8.20435 4.5 9V30C4.5 30.7956 4.81607 31.5587 5.37868 32.1213C5.94129 32.6839 6.70435 33 7.5 33H20.25"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M4.5 15H31.5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M12 3V9"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>`,
    },
    {
      label: "Occupied",
      count: 17,
      icon: ` <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M12 3V9"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M24 3V9"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M31.5 21V9C31.5 8.20435 31.1839 7.44129 30.6213 6.87868C30.0587 6.31607 29.2956 6 28.5 6H7.5C6.70435 6 5.94129 6.31607 5.37868 6.87868C4.81607 7.44129 4.5 8.20435 4.5 9V30C4.5 30.7956 4.81607 31.5587 5.37868 32.1213C5.94129 32.6839 6.70435 33 7.5 33H19.5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M4.5 15H31.5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M24 30L27 33L33 27"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>`,
    },
    {
      label: "Not ready",
      count: 4,
      icon: `<svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M31.5 11.25V9C31.5 8.20435 31.1839 7.44129 30.6213 6.87868C30.0587 6.31607 29.2956 6 28.5 6H7.5C6.70435 6 5.94129 6.31607 5.37868 6.87868C4.81607 7.44129 4.5 8.20435 4.5 9V30C4.5 30.7956 4.81607 31.5587 5.37868 32.1213C5.94129 32.6839 6.70435 33 7.5 33H12.75"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M24 3V9"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M12 3V9"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M4.5 15H12"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M26.25 26.25L24 24.45V21"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M24 33C28.9706 33 33 28.9706 33 24C33 19.0294 28.9706 15 24 15C19.0294 15 15 19.0294 15 24C15 28.9706 19.0294 33 24 33Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>`,
    },
    {
      label: "Out of order",
      count: 1,
      icon: `<svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M12 3V9"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M24 3V9"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M31.5 19.5V9C31.5 8.20435 31.1839 7.44129 30.6213 6.87868C30.0587 6.31607 29.2956 6 28.5 6H7.5C6.70435 6 5.94129 6.31607 5.37868 6.87868C4.81607 7.44129 4.5 8.20435 4.5 9V30C4.5 30.7956 4.81607 31.5587 5.37868 32.1213C5.94129 32.6839 6.70435 33 7.5 33H19.5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M4.5 15H31.5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M25.5 33L33 25.5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
                <path
                    d="M25.5 25.5L33 33"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>`,
    },
  ],
  traces: [
    {
      id: "01",
      guestName: "Leonard Tall",
      room: "24",
      date: "May 22, 2026",
      time: "10:14PM",
      department: "Back Office",
      text: "Room 408 has requested additional pillows and a wake-up call at 7am daily.",
    },
    {
      id: "02",
      guestName: "Jerry Cooper",
      room: "12",
      date: "May 22, 2026",
      time: "02:14PM",
      department: "Admin",
      text: "Special Guest. A well known journalist that writes reviews about Hotels.",
    },
    {
      id: "03",
      guestName: "Alister Map",
      room: "12",
      date: "May 22, 2026",
      time: "02:14PM",
      department: "Admin",
      text: "Guest with special needs.",
    },
    {
      id: "04",
      guestName: "Drogan Alpas",
      room: "12",
      date: "May 22, 2026",
      time: "02:14PM",
      department: "Admin",
      text: "Guest requiring special accommodations.",
    },
    {
      id: "05",
      guestName: "Jerry Cooper",
      room: "12",
      date: "May 22, 2026",
      time: "02:14PM",
      department: "Admin",
      text: "Is accompanied by a pet.",
    },
  ],
  todos: [
    {
      id: 1,
      text: "Call Cleaning for the ConferenceRoom",
      completed: false,
    },
    {
      id: 2,
      text: "Upload Documents on Drive",
      completed: false,
    },
    {
      id: 3,
      text: "Update OS tonight at 2AM",
      completed: false,
    },
    {
      id: 4,
      text: "Send ALL reports till 30.04.2026",
      completed: false,
    },
    {
      id: 5,
      text: "Send the package to room 53",
      completed: true,
    },
    {
      id: 6,
      text: "Bring the package to the room 27",
      completed: true,
    },
    {
      id: 7,
      text: "Recharge the printer today after 17:00",
      completed: true,
    },
    {
      id: 8,
      text: "Clean up the front desk",
      completed: true,
    },
  ],
  activities: [
    {
      id: 11,
      status: "Guest Check-Out",
      time: "11:30PM",
      text: "Tim Morsem completed checkout and changed Room 22 availability status.",
    },
    {
      id: 22,
      status: "Room Cleaning Done",
      time: "10:50AM",
      text: "Ana Juva marked room 12 as Clean and Ready for Guest",
    },
    {
      id: 33,
      status: "Room Cleaning Done",
      time: "10:30AM",
      text: "Ana Juva marked room 12 as Clean and Ready for Guest",
    },
    {
      id: 44,
      status: "Conference Room Setup",
      time: "09:44AM",
      text: "Dara Jayson completed checkout and changed Conference Room #1 availability status.",
    },
    {
      id: 55,
      status: "Breakfast Ready",
      time: "8:00AM",
      text: "Tom Anderson marked Restaurant as open for breakfast.",
    },
  ],
  guests: [
    {
      id: `guest-${1}`,
      guest: "Leonard Brom",
      room: "Room 22",
      entityType: "GUEST",
      status: "QUEUEING",
    },
    {
      id: `guest-${2}`,
      guest: "Marcos N. Borland",
      room: "Room 3",
      entityType: "GUEST",
      status: "IN_HOUSE",
    },
    {
      id: `guest-${3}`,
      guest: "James Edwards",
      room: "Room 9",
      entityType: "GUEST",
      status: "IN_HOUSE",
    },
  ],
  rooms: [
    {
      id: `room-${1}`,
      name: "Manon Landry",
      room: "Room 7",
      entityType: "ROOM",
      status: "OCCUPIED",
      timeRange: { from: "", to: "May 28, 2026" },
    },
    {
      id: `room-${2}`,
      name: "Mathilda van Die",
      room: "Room 22",
      entityType: "ROOM",
      status: "OCCUPIED",
      timeRange: { from: "", to: "May 29, 2026" },
    },
    {
      id: `room-${3}`,
      name: "Leonard Brom",
      room: "Room 22",
      entityType: "ROOM",
      status: "OCCUPIED",
      timeRange: { from: "", to: "May 30, 2026" },
    },
  ],
};
