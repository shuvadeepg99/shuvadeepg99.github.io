// One entry per degree. Courses are plain text, one per line:
//
//   code | course name | type | credits | grade
//
// Leave a field empty if you don't have it (keep the bars). A column that is
// empty for the whole degree is not shown. Grade counts are worked out from
// these lines, so there are no totals to update. A term can also have
// cgpa: "9.00", the CGPA up to the end of that term.
Site.content("courses", {
  title: "Coursework",
  programmes: [
    {
      id: "iisc",
      tab: "Masters, IISc",
      name: "Masters in Data Science & Business Analytics",
      school: "IISc Bangalore",
      cgpa: "8.80",
      note: "Batch Gold Medalist",
      // Best grade first. Points are shown beside each grade.
      scale: { "A+": 10, "A": 9, "B+": 8, "B": 7 },
      terms: [
        {
          name: "August term, 2024–25",
          courses: `
            MG 201 | Managerial Economics            | Hard core |  | A
            MG 212 | Behavioral Science              | Hard core |  | A
            MG 241 | Marketing Management            | Hard core |  | A
            MG 251 | Finance and Accounts            | Hard core |  | A
            MG 219 | Introductory Probability Theory | Hard core |  | B+
          `,
        },
        {
          name: "January term, 2024–25",
          courses: `
            MG 211 | Human Resource Management                          | Hard core           |  | A+
            MG 223 | Applied Operations Research                        | Soft core           |  | A
            MG 258 | Financial Instruments & Risk Management Strategies | Elective            |  | B+
            MG 220 | Introductory Statistics                            | Hard core           |  | B+
            PS 301 | S and T Policy Discussions                         | Institute elective  |  | B+
            DS 207 | Introduction to Natural Language Processing        | Institute elective  |  | B
          `,
        },
        {
          name: "August term, 2025–26",
          courses: `
            MG 261 | Operations Management                | Hard core          |  | B+
            MG 225 | Decision Models                      | Soft core          |  | A
            MG 265 | Data Mining                          | Soft core          |  | B
            CO 201 | The Art of Communications for Leaders | Institute elective |  | A+
            MG 229 | Regression and Time Series Analysis  | Soft core          |  | B+
          `,
        },
        {
          name: "January term, 2025–26",
          courses: `
            MG 299 | Project: Hybrid Demand Forecasting & Scenario-Based Supply Optimisation for Water Distribution Networks: Evidence from UK Supply Zones | Project | 0:16 | A+
          `,
        },
      ],
    },
    {
      id: "btech",
      tab: "B.Tech, IIEST Shibpur",
      name: "B.Tech in Mechanical Engineering",
      school: "IIEST Shibpur",
      cgpa: "9.36",
      scale: { "O": 10, "E": 9, "A": 8, "B": 7, "C": 6, "D": 5 },
      terms: [
        {
          name: "First semester",
          cgpa: "8.83",
          courses: `
            CE 1201  | Environment & Ecology                   | Theory    | 2 | B
            CH 1201  | Chemistry                               | Theory    | 4 | E
            CS 1201  | Introduction to Computing & Programming | Theory    | 3 | E
            ET 1201  | Basic Electronics Engineering           | Theory    | 3 | E
            MA 101   | Mathematics I                           | Theory    | 4 | O
            AM 1251  | Drawing Practice                        | Sessional | 2 | A
            CH 1251  | Chemistry Lab                           | Sessional | 2 | E
            CS 1251  | Computing Practice Lab                  | Sessional | 2 | A
            ET 1251  | Basic Electronics Engineering Lab       | Sessional | 2 | E
          `,
        },
        {
          name: "Second semester",
          cgpa: "8.90",
          courses: `
            AM 1201  | Mechanics                             | Theory    | 4 | E
            EE 1201  | Basic Electrical Engineering          | Theory    | 3 | O
            HU 1201  | Professional Communication in English | Theory    | 3 | E
            MA 201   | Mathematics II                        | Theory    | 4 | A
            PH 1201  | Physics                               | Theory    | 4 | E
            EE 1251  | Basic Electrical Engineering Lab      | Sessional | 2 | E
            PH 1251  | Physics I Lab                         | Sessional | 2 | E
            WS 1251  | Workshop Practice                     | Sessional | 2 | E
          `,
        },
        {
          name: "Third semester",
          cgpa: "9.01",
          courses: `
            AM 302   | Rigid Body Dynamics                               | Theory    | 4 | O
            AM 304   | Strength of Materials                             | Theory    | 4 | E
            HU 3401  | Introduction to Management & Industrial Sociology | Theory    | 4 | E
            MA 301   | Mathematics III                                   | Theory    | 4 | O
            ME 301   | Fundamentals of Thermodynamics                    | Theory    | 3 | E
            AM 351   | Machine Drawing                                   | Sessional | 2 | A
            AM 354   | Strength of Materials Lab                         | Sessional | 2 | A
            ME 351   | Thermodynamics Lab                                | Sessional | 2 | E
            ME 371   | Mini Project I                                    | Sessional | 2 | O
          `,
        },
        {
          name: "Fourth semester",
          cgpa: "9.16",
          courses: `
            AM 403   | Fluid Mechanics                                | Theory    | 4 | O
            ME 401   | Basics of Machine Design                       | Theory    | 3 | O
            ME 402   | Applied Thermodynamics                         | Theory    | 4 | E
            ME 403   | Engineering Materials and Processes            | Theory    | 4 | E
            ME 404   | Mechanical Measurement and Control Engineering | Theory    | 4 | O
            AM 453   | Fluid Mechanics Lab                            | Sessional | 2 | E
            ME 451   | Applied Thermodynamics Lab                     | Sessional | 2 | O
            ME 452   | Mechanical Measurement Lab                     | Sessional | 2 | E
            ME 471   | Mini Project II                                | Sessional | 2 | O
          `,
        },
        {
          name: "Fifth semester",
          cgpa: "9.15",
          courses: `
            HU 5601  | Economics                          | Theory    | 2 | C
            ME 501   | Kinematics of Mechanisms           | Theory    | 3 | E
            ME 502   | Heat Transfer                      | Theory    | 3 | E
            ME 503   | Machine Tools & Metal Cutting      | Theory    | 3 | O
            ME 531/1 | Solar Energy and its Applications  | Theory    | 3 | O
            ME 551   | Basics of Machine Design Sessional | Sessional | 2 | E
            ME 552   | Heat Transfer Lab                  | Sessional | 2 | O
            ME 553   | Machine Tools & Metal Cutting Lab  | Sessional | 2 | E
          `,
        },
        {
          name: "Sixth semester",
          cgpa: "9.23",
          courses: `
            AM 601   | Fluid Power Engineering                   | Theory    | 3 | O
            ME 601   | Design of Power Transmission Elements     | Theory    | 3 | E
            ME 602   | Boiler and Steam Turbine                  | Theory    | 3 | O
            ME 603   | Dynamics of Machines and Vibration        | Theory    | 3 | E
            ME 604   | Manufacturing Technology                  | Theory    | 3 | O
            AM 671   | Fluid Power Engineering Lab               | Sessional | 2 | O
            ME 651   | Design of Power Transmission Elements Lab | Sessional | 2 | O
            ME 652   | Modeling and Simulation Lab               | Sessional | 2 | O
            ME 671   | Comprehensive Viva Voce                   | Sessional | 2 | E
          `,
        },
        {
          name: "Seventh semester",
          cgpa: "9.30",
          courses: `
            HU 7801  | Accounting and Financial Management                      | Theory    | 2 | E
            MA 731/1 | Operations Research (Elective II)                        | Theory    | 3 | O
            ME 701   | Tribo Design of Machine Elements                         | Theory    | 4 | O
            ME 702   | Internal Combustion Engines                              | Theory    | 3 | E
            ME 704/1 | Automation and Computerized Manufacturing (Elective III) | Theory    | 3 | O
            ME 751   | Tribo Design of Machine Elements Sessional               | Sessional | 3 | O
            ME 752   | Internal Combustion Engines Lab                          | Sessional | 3 | O
            ME 753   | Project & Thesis Part I                                  | Sessional | 2 | E
            ME 754   | Steam Power Lab                                          | Sessional | 2 | O
          `,
        },
        {
          name: "Eighth semester",
          cgpa: "9.36",
          courses: `
            ME 801   | Industrial Engineering and Operations Research | Theory    | 3 | O
            ME 802   | Computational Methods                          | Theory    | 3 | O
            ME 804   | Refrigeration and Air-conditioning             | Theory    | 3 | O
            ME 805   | Modern Manufacturing Technology                | Theory    | 3 | O
            ME 821/1 | Automobile Engineering (Elective IV)           | Theory    | 3 | O
            ME 851   | Computational Methods Lab                      | Sessional | 2 | E
            ME 852   | Modern Manufacturing Technology Lab            | Sessional | 2 | O
            ME 853   | Project Thesis Part II                         | Sessional | 4 | E
            ME 871   | Project Thesis Part II Viva Voce               | Sessional | 2 | E
            ME 872   | Comprehensive Viva Voce                        | Sessional | 3 | O
          `,
        },
      ],
    },
  ],
});
