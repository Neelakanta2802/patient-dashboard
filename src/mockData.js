export const mockPatients = [
  {
    name: "Jessica Taylor",
    gender: "Female",
    age: 31,
    profile_picture: "https://fedskillstest.coalitiontechnologies.workers.dev/images/jessica.png",
    date_of_birth: "August 23, 1988",
    phone_number: "(415) 555-1234",
    emergency_contact: "Thomas Taylor",
    emergency_contact_phone: "(415) 555-5678",
    insurance_type: "Sunrise Health Assurance",
    diagnosis_history: [
      {
        month: "October",
        year: 2023,
        blood_pressure: {
          systolic: { value: 120, levels: "Normal" },
          diastolic: { value: 80, levels: "Normal" }
        },
        heart_rate: { value: 75, levels: "Normal" },
        respiratory_rate: { value: 18, levels: "Normal" },
        temperature: { value: 98.2, levels: "Normal" }
      },
      {
        month: "November",
        year: 2023,
        blood_pressure: {
          systolic: { value: 130, levels: "Elevated" },
          diastolic: { value: 85, levels: "Normal" }
        },
        heart_rate: { value: 80, levels: "Normal" },
        respiratory_rate: { value: 19, levels: "Normal" },
        temperature: { value: 98.4, levels: "Normal" }
      },
      {
        month: "December",
        year: 2023,
        blood_pressure: {
          systolic: { value: 140, levels: "Higher than Average" },
          diastolic: { value: 90, levels: "Higher than Average" }
        },
        heart_rate: { value: 85, levels: "Normal" },
        respiratory_rate: { value: 20, levels: "Normal" },
        temperature: { value: 98.6, levels: "Normal" }
      },
      {
        month: "January",
        year: 2024,
        blood_pressure: {
          systolic: { value: 150, levels: "Higher than Average" },
          diastolic: { value: 80, levels: "Normal" }
        },
        heart_rate: { value: 72, levels: "Normal" },
        respiratory_rate: { value: 18, levels: "Normal" },
        temperature: { value: 98.0, levels: "Normal" }
      },
      {
        month: "February",
        year: 2024,
        blood_pressure: {
          systolic: { value: 145, levels: "Higher than Average" },
          diastolic: { value: 82, levels: "Normal" }
        },
        heart_rate: { value: 78, levels: "Normal" },
        respiratory_rate: { value: 22, levels: "Normal" },
        temperature: { value: 98.8, levels: "Normal" }
      },
      {
        month: "March",
        year: 2024,
        blood_pressure: {
          systolic: { value: 160, levels: "Higher than Average" },
          diastolic: { value: 78, levels: "Lower than Average" }
        },
        heart_rate: { value: 78, levels: "Lower than Average" },
        respiratory_rate: { value: 20, levels: "Normal" },
        temperature: { value: 98.6, levels: "Normal" }
      }
    ],
    diagnostic_list: [
      {
        name: "Hypertension",
        description: "Chronic high blood pressure",
        status: "Under Observation"
      },
      {
        name: "Type 2 Diabetes",
        description: "Cured",
        status: "Cured"
      },
      {
        name: "Asthma",
        description: "Recurrent respiratory issues",
        status: "Active"
      }
    ],
    lab_results: [
      "Blood Test",
      "CT Scan - Abdomen",
      "Radiology Reports",
      "X-Ray Chest",
      "Urine Test"
    ]
  },
  {
    name: "Emily Williams",
    gender: "Female",
    age: 18,
    profile_picture: "https://fedskillstest.coalitiontechnologies.workers.dev/images/emily.png",
    date_of_birth: "September 15, 2007",
    phone_number: "(415) 555-2345",
    emergency_contact: "Jane Williams",
    emergency_contact_phone: "(415) 555-9012",
    insurance_type: "National Health Assurance",
    diagnosis_history: [],
    diagnostic_list: [],
    lab_results: []
  },
  {
    name: "Ryan Johnson",
    gender: "Male",
    age: 45,
    profile_picture: "https://fedskillstest.coalitiontechnologies.workers.dev/images/ryan.png",
    date_of_birth: "June 12, 1978",
    phone_number: "(415) 555-3456",
    emergency_contact: "Mary Johnson",
    emergency_contact_phone: "(415) 555-2345",
    insurance_type: "Blue Cross Blue Shield",
    diagnosis_history: [],
    diagnostic_list: [],
    lab_results: []
  },
  {
    name: "Brandon Mitchell",
    gender: "Male",
    age: 36,
    profile_picture: "https://fedskillstest.coalitiontechnologies.workers.dev/images/brandon.png",
    date_of_birth: "December 5, 1987",
    phone_number: "(415) 555-4567",
    emergency_contact: "Sarah Mitchell",
    emergency_contact_phone: "(415) 555-8765",
    insurance_type: "Cigna",
    diagnosis_history: [],
    diagnostic_list: [],
    lab_results: []
  },
  {
    name: "Olivia Brown",
    gender: "Female",
    age: 24,
    profile_picture: "https://fedskillstest.coalitiontechnologies.workers.dev/images/olivia.png",
    date_of_birth: "April 3, 2000",
    phone_number: "(415) 555-5678",
    emergency_contact: "David Brown",
    emergency_contact_phone: "(415) 555-4321",
    insurance_type: "Aetna",
    diagnosis_history: [],
    diagnostic_list: [],
    lab_results: []
  }
];
