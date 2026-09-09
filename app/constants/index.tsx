export const sampleResumes: Resume[] = [
  {
    id: "1",
    companyName: "Google",
    jobTitle: "Senior Frontend Engineer",
    imagePath: "/images/resume-1.png",
    resumePath: "/resumes/resume-1.pdf",
    feedback: {
      overallScore: 88,
      ATS: {
        score: 92,
        tips: [
          { type: "good", tip: "Excellent keyword optimization for modern React frameworks." },
          { type: "improve", tip: "Include full names alongside abbreviations (e.g., Progressive Web Apps)." }
        ],
      },
      toneAndStyle: {
        score: 85,
        tips: [
          {
            type: "good",
            tip: "Strong action-oriented language throughout.",
            explanation: "Verbs like 'spearheaded' and 'architected' demonstrate strong leadership."
          }
        ],
      },
      content: {
        score: 87,
        tips: [
          {
            type: "good",
            tip: "Quantifiable achievements are clear.",
            explanation: "Mentioning the 35% improvement in page load speed adds credible context."
          }
        ],
      },
      structure: {
        score: 90,
        tips: [
          {
            type: "good",
            tip: "Clean single-column layout.",
            explanation: "Ensures high readability for automated parsers."
          }
        ],
      },
      skills: {
        score: 86,
        tips: [
          {
            type: "improve",
            tip: "Highlight state management expertise.",
            explanation: "Add explicit mentions of Redux Toolkit or Zustand."
          }
        ],
      },
    },
  },
  {
    id: "2",
    companyName: "Microsoft",
    jobTitle: "Cloud Solutions Architect",
    imagePath: "/images/resume-2.png",
    resumePath: "/resumes/resume-2.pdf",
    feedback: {
      overallScore: 62,
      ATS: {
        score: 58,
        tips: [
          { type: "improve", tip: "Remove multi-column tables to avoid parsing errors." }
        ],
      },
      toneAndStyle: {
        score: 70,
        tips: [
          {
            type: "improve",
            tip: "Tone feels overly passive.",
            explanation: "Replace phrases like 'was responsible for' with dynamic action verbs."
          }
        ],
      },
      content: {
        score: 60,
        tips: [
          {
            type: "improve",
            tip: "Lack of specific Azure metrics.",
            explanation: "Quantify the scale of cloud migrations or cost reductions achieved."
          }
        ],
      },
      structure: {
        score: 65,
        tips: [
          {
            type: "improve",
            tip: "Inconsistent font sizing across headers.",
            explanation: "Standardize section heading sizes to maintain consistent hierarchy."
          }
        ],
      },
      skills: {
        score: 57,
        tips: [
          {
            type: "good",
            tip: "Broad cloud coverage.",
            explanation: "Covers key concepts like Infrastructure as Code and CI/CD pipelines."
          }
        ],
      },
    },
  },
  {
    id: "3",
    companyName: "Apple",
    jobTitle: "iOS Application Developer",
    imagePath: "/images/resume-3.png",
    resumePath: "/resumes/resume-3.pdf",
    feedback: {
      overallScore: 79,
      ATS: {
        score: 82,
        tips: [
          { type: "good", tip: "Clear designation of technical skills and certifications." }
        ],
      },
      toneAndStyle: {
        score: 80,
        tips: [
          {
            type: "good",
            tip: "Professional and concise phrasing.",
            explanation: "Descriptions are direct and avoid unnecessary jargon."
          }
        ],
      },
      content: {
        score: 76,
        tips: [
          {
            type: "improve",
            tip: "Add app store metrics.",
            explanation: "Include user ratings, active user counts, or download numbers."
          }
        ],
      },
      structure: {
        score: 81,
        tips: [
          {
            type: "good",
            tip: "Effective visual hierarchy.",
            explanation: "Bold keywords make scanability very smooth."
          }
        ],
      },
      skills: {
        score: 78,
        tips: [
          {
            type: "good",
            tip: "Strong Swift and SwiftUI foundation.",
            explanation: "Demonstrates up-to-date mobile development practices."
          }
        ],
      },
    },
  },
  {
    id: "4",
    companyName: "Amazon",
    jobTitle: "Distributed Systems Backend Engineer",
    imagePath: "/images/resume-4.png",
    resumePath: "/resumes/resume-4.pdf",
    feedback: {
      overallScore: 91,
      ATS: {
        score: 95,
        tips: [
          { type: "good", tip: "Includes exact target keywords like microservices and high-availability." }
        ],
      },
      toneAndStyle: {
        score: 89,
        tips: [
          {
            type: "good",
            tip: "Confident, metric-driven language.",
            explanation: "Directly aligns with leadership principles."
          }
        ],
      },
      content: {
        score: 92,
        tips: [
          {
            type: "good",
            tip: "Exceptional metric detail.",
            explanation: "High-throughput claims are backed by solid millisecond latency numbers."
          }
        ],
      },
      structure: {
        score: 88,
        tips: [
          {
            type: "good",
            tip: "Clean line spacing and margins.",
            explanation: "Allows dense information to remain readable."
          }
        ],
      },
      skills: {
        score: 90,
        tips: [
          {
            type: "good",
            tip: "Comprehensive backend ecosystem.",
            explanation: "Well-balanced listing of languages (Java, Go) and database systems."
          }
        ],
      },
    },
  },
  {
    id: "5",
    companyName: "Meta",
    jobTitle: "Product UI/UX Engineer",
    imagePath: "/images/resume-5.png",
    resumePath: "/resumes/resume-5.pdf",
    feedback: {
      overallScore: 52,
      ATS: {
        score: 45,
        tips: [
          { type: "improve", tip: "Avoid graphical progress bars for skill levels." }
        ],
      },
      toneAndStyle: {
        score: 60,
        tips: [
          {
            type: "improve",
            tip: "Descriptions are overly creative.",
            explanation: "Use standardized industry terminology instead of conversational style."
          }
        ],
      },
      content: {
        score: 55,
        tips: [
          {
            type: "improve",
            tip: "Focus more on engineering impact.",
            explanation: "Shift focus from purely visual design to system performance and component reusability."
          }
        ],
      },
      structure: {
        score: 50,
        tips: [
          {
            type: "improve",
            tip: "Two-column design breaks ATS parsing order.",
            explanation: "Reorganize into a linear layout."
          }
        ],
      },
      skills: {
        score: 50,
        tips: [
          {
            type: "improve",
            tip: "Explicitly separate tools from core languages.",
            explanation: "Group Figma/Adobe XD separately from JavaScript/TypeScript."
          }
        ],
      },
    },
  },
  {
    id: "6",
    companyName: "Netflix",
    jobTitle: "Lead Full Stack Platform Engineer",
    imagePath: "/images/resume-6.png",
    resumePath: "/resumes/resume-6.pdf",
    feedback: {
      overallScore: 83,
      ATS: {
        score: 88,
        tips: [
          { type: "good", tip: "Standard header structure easily processed by ATS." }
        ],
      },
      toneAndStyle: {
        score: 82,
        tips: [
          {
            type: "good",
            tip: "Strong executive presence.",
            explanation: "Clearly articulates technical strategy alongside hands-on execution."
          }
        ],
      },
      content: {
        score: 80,
        tips: [
          {
            type: "good",
            tip: "Solid balance of frontend and backend impact.",
            explanation: "Demonstrates cross-functional ownership."
          }
        ],
      },
      structure: {
        score: 84,
        tips: [
          {
            type: "good",
            tip: "Consistent chronological order.",
            explanation: "Clear employment history with crisp date formatting."
          }
        ],
      },
      skills: {
        score: 81,
        tips: [
          {
            type: "good",
            tip: "Diverse technical stack.",
            explanation: "Covers Node.js, GraphQL, React, and serverless infrastructure."
          }
        ],
      },
    },
  },
];

export const AIResponseFormat = `
      interface Feedback {
      overallScore: number; //max 100
      ATS: {
        score: number; //rate based on ATS suitability
        tips: {
          type: "good" | "improve";
          tip: string; //give 3-4 tips
        }[];
      };
      toneAndStyle: {
        score: number; //max 100
        tips: {
          type: "good" | "improve";
          tip: string; //make it a short "title" for the actual explanation
          explanation: string; //explain in detail here
        }[]; //give 3-4 tips
      };
      content: {
        score: number; //max 100
        tips: {
          type: "good" | "improve";
          tip: string; //make it a short "title" for the actual explanation
          explanation: string; //explain in detail here
        }[]; //give 3-4 tips
      };
      structure: {
        score: number; //max 100
        tips: {
          type: "good" | "improve";
          tip: string; //make it a short "title" for the actual explanation
          explanation: string; //explain in detail here
        }[]; //give 3-4 tips
      };
      skills: {
        score: number; //max 100
        tips: {
          type: "good" | "improve";
          tip: string; //make it a short "title" for the actual explanation
          explanation: string; //explain in detail here
        }[]; //give 3-4 tips
      };
    }`;

export const prepareInstructions = ({
  jobTitle,
  jobDescription,
}: {
  jobTitle: string;
  jobDescription: string;
}) =>
  `You are an expert in ATS (Applicant Tracking System) and resume analysis.
  Please analyze and rate this resume and suggest how to improve it.
  The rating can be low if the resume is bad.
  Be thorough and detailed. Don't be afraid to point out any mistakes or areas for improvement.
  If there is a lot to improve, don't hesitate to give low scores. This is to help the user to improve their resume.
  If available, use the job description for the job user is applying to to give more detailed feedback.
  If provided, take the job description into consideration.
  The job title is: ${jobTitle}
  The job description is: ${jobDescription}
  Provide the feedback using the following format: ${AIResponseFormat}
  Return the analysis as a JSON object, without any other text and without the backticks.
  Do not include any other text or comments.`;