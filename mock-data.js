/* Mock datasets for YATRA SATHI in Kathmandu Valley */
const MOCK_DATA = {
  routes: [
    {
      id: "R1",
      name: "Ratnapark - Koteshwor",
      origin: "Ratnapark",
      destination: "Koteshwor",
      polyline: [
        [27.7049, 85.3149],
        [27.7032, 85.3223],
        [27.7005, 85.3298],
        [27.6972, 85.3368],
        [27.6921, 85.3442],
      ],
      stops: [
        { name: "Ratnapark", coord: [27.7049, 85.3149], board: 14, alight: 3 },
        { name: "Putalisadak", coord: [27.7034, 85.322], board: 9, alight: 5 },
        { name: "Baneshwor", coord: [27.6999, 85.3341], board: 18, alight: 10 },
        { name: "Koteshwor", coord: [27.6921, 85.3442], board: 6, alight: 22 },
      ],
      etaMins: 11,
      buses: [
        { id: "BA 1 KHA 2201", progress: 0.3 },
        { id: "BA 1 KHA 3350", progress: 0.72 },
      ],
    },
    {
      id: "R2",
      name: "Lagankhel - Kalanki",
      origin: "Lagankhel",
      destination: "Kalanki",
      polyline: [
        [27.6665, 85.3223],
        [27.6774, 85.3195],
        [27.6892, 85.312],
        [27.6939, 85.2995],
      ],
      stops: [
        { name: "Lagankhel", coord: [27.6665, 85.3223], board: 12, alight: 4 },
        { name: "Tripureshwor", coord: [27.6941, 85.3138], board: 8, alight: 7 },
        { name: "Kalimati", coord: [27.6974, 85.3008], board: 10, alight: 9 },
        { name: "Kalanki", coord: [27.6939, 85.2995], board: 5, alight: 16 },
      ],
      etaMins: 17,
      buses: [{ id: "BA 2 KHA 7812", progress: 0.52 }],
    },
    {
      id: "R3",
      name: "Swayambhu - Chabahil",
      origin: "Swayambhu",
      destination: "Chabahil",
      polyline: [
        [27.7148, 85.29],
        [27.7121, 85.3032],
        [27.7102, 85.3178],
        [27.7194, 85.3452],
      ],
      stops: [
        { name: "Swayambhu", coord: [27.7148, 85.29], board: 7, alight: 2 },
        { name: "Sorhakhutte", coord: [27.7118, 85.3054], board: 11, alight: 6 },
        { name: "Maitidevi", coord: [27.712, 85.3338], board: 13, alight: 12 },
        { name: "Chabahil", coord: [27.7194, 85.3452], board: 4, alight: 14 },
      ],
      etaMins: 8,
      buses: [{ id: "BA 3 KHA 9123", progress: 0.62 }],
    },
  ],
  officesAndSchools: [
    { label: "Office (09:30)", targetHour: 9, targetMinute: 30 },
    { label: "School (08:45)", targetHour: 8, targetMinute: 45 },
  ],
  driver: {
    id: "DRV-778",
    name: "Sagar Tamang",
    assignedRouteId: "R1",
    totalKm: 1260.4,
    totalTrips: 322,
  },
};
