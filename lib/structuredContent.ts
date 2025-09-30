// Structured content for standards - full text broken into sections

export interface ContentParagraph {
  id: string;
  text: string;
  type: 'paragraph' | 'bullet' | 'heading' | 'note';
}

export interface ContentSection {
  id: string;
  title: string;
  page: number;
  keywords: string[];
  content: ContentParagraph[];
  subsections?: ContentSection[];
}

export interface ContentChapter {
  id: string;
  title: string;
  page: number;
  description: string;
  keywords: string[];
  sections: ContentSection[];
  content?: ContentParagraph[];
}

export interface StructuredStandard {
  id: string;
  title: string;
  shortName: string;
  version: string;
  description: string;
  totalPages: number;
  chapters: ContentChapter[];
}

// PMBOK 7th Edition - Structured Content
export const pmbokContent: StructuredStandard = {
  id: 'pmbok',
  title: 'A Guide to the Project Management Body of Knowledge (PMBOK® Guide)',
  shortName: 'PMBOK 7',
  version: '7th Edition',
  description: 'The standard for project management developed by PMI',
  totalPages: 367,
  chapters: [
    {
      id: 'PMBOK-CH1',
      title: 'Introduction',
      page: 1,
      description: 'Overview of the PMBOK Guide and project management framework',
      keywords: ['introduction', 'overview', 'framework', 'project management'],
      sections: [
        {
          id: 'PMBOK-CH1-S1',
          title: 'Purpose of the PMBOK Guide',
          page: 2,
          keywords: ['purpose', 'guide', 'objectives'],
          content: [
            {
              id: 'PMBOK-CH1-S1-P1',
              type: 'paragraph',
              text: 'The PMBOK Guide provides guidelines for managing individual projects and defines project management related concepts. It describes the project management life cycle and its related processes, as well as the project life cycle.'
            },
            {
              id: 'PMBOK-CH1-S1-P2',
              type: 'paragraph',
              text: 'This guide recognizes 49 processes that fall into 5 basic Process Groups and 10 Knowledge Areas that are typical of almost all projects. It is intended to provide a common lexicon within the profession and practice for talking about and writing about project management.'
            },
            {
              id: 'PMBOK-CH1-S1-P3',
              type: 'note',
              text: 'Note: The PMBOK Guide is process-based, meaning it describes work as being accomplished by processes. This approach is consistent with other management standards such as ISO 9000 and the Software Engineering Institute\'s CMMI.'
            }
          ]
        },
        {
          id: 'PMBOK-CH1-S2',
          title: 'What is a Project?',
          page: 5,
          keywords: ['project', 'definition', 'characteristics', 'temporary'],
          content: [
            {
              id: 'PMBOK-CH1-S2-P1',
              type: 'heading',
              text: 'Project Definition'
            },
            {
              id: 'PMBOK-CH1-S2-P2',
              type: 'paragraph',
              text: 'A project is a temporary endeavor undertaken to create a unique product, service, or result. The temporary nature of projects indicates that a project has a definite beginning and end.'
            },
            {
              id: 'PMBOK-CH1-S2-P3',
              type: 'heading',
              text: 'Key Characteristics of Projects'
            },
            {
              id: 'PMBOK-CH1-S2-P4',
              type: 'bullet',
              text: 'Temporary: Every project has a definite beginning and a definite end'
            },
            {
              id: 'PMBOK-CH1-S2-P5',
              type: 'bullet',
              text: 'Unique: Projects create unique deliverables, which are products, services, or results'
            },
            {
              id: 'PMBOK-CH1-S2-P6',
              type: 'bullet',
              text: 'Progressive Elaboration: Projects are developed in steps and continue by increments'
            }
          ]
        },
        {
          id: 'PMBOK-CH1-S3',
          title: 'What is Project Management?',
          page: 8,
          keywords: ['project management', 'definition', 'processes', 'knowledge'],
          content: [
            {
              id: 'PMBOK-CH1-S3-P1',
              type: 'paragraph',
              text: 'Project management is the application of knowledge, skills, tools, and techniques to project activities to meet project requirements. Project management is accomplished through the appropriate application and integration of project management processes.'
            },
            {
              id: 'PMBOK-CH1-S3-P2',
              type: 'paragraph',
              text: 'Managing a project typically includes identifying requirements, addressing the various needs, concerns, and expectations of the stakeholders, and balancing the competing project constraints including scope, quality, schedule, budget, resources, and risks.'
            }
          ]
        }
      ]
    },
    {
      id: 'PMBOK-CH2',
      title: 'Initiating Process Group',
      page: 15,
      description: 'Processes performed to define a new project or phase',
      keywords: ['initiating', 'charter', 'stakeholders', 'authorization'],
      sections: [
        {
          id: 'PMBOK-CH2-S1',
          title: 'Develop Project Charter',
          page: 18,
          keywords: ['charter', 'authorization', 'formal', 'document'],
          content: [
            {
              id: 'PMBOK-CH2-S1-P1',
              type: 'paragraph',
              text: 'Develop Project Charter is the process of developing a document that formally authorizes the existence of a project and provides the project manager with the authority to apply organizational resources to project activities.'
            },
            {
              id: 'PMBOK-CH2-S1-P2',
              type: 'heading',
              text: 'Key Inputs to Project Charter'
            },
            {
              id: 'PMBOK-CH2-S1-P3',
              type: 'bullet',
              text: 'Business case: Provides necessary information from a business standpoint to determine if the project is worth the investment'
            },
            {
              id: 'PMBOK-CH2-S1-P4',
              type: 'bullet',
              text: 'Agreement: Used to define initial intentions for a project'
            },
            {
              id: 'PMBOK-CH2-S1-P5',
              type: 'bullet',
              text: 'Enterprise environmental factors: Internal and external factors that surround or influence project success'
            }
          ]
        },
        {
          id: 'PMBOK-CH2-S2',
          title: 'Identify Stakeholders',
          page: 25,
          keywords: ['stakeholders', 'identification', 'analysis', 'engagement'],
          content: [
            {
              id: 'PMBOK-CH2-S2-P1',
              type: 'paragraph',
              text: 'Identify Stakeholders is the process of identifying project stakeholders regularly and analyzing and documenting relevant information regarding their interests, involvement, interdependencies, influence, and potential impact on project success.'
            },
            {
              id: 'PMBOK-CH2-S2-P2',
              type: 'paragraph',
              text: 'Stakeholders are individuals, groups, or organizations who may affect, be affected by, or perceive themselves to be affected by a decision, activity, or outcome of a project, program, or portfolio.'
            },
            {
              id: 'PMBOK-CH2-S2-P3',
              type: 'note',
              text: 'Note: Stakeholder identification is a continuous process throughout the project life cycle. The project environment changes, new stakeholders may emerge, and existing stakeholders may no longer be involved.'
            }
          ]
        }
      ]
    },
    {
      id: 'PMBOK-CH3',
      title: 'Planning Process Group',
      page: 45,
      description: 'Processes to establish scope, refine objectives, and define actions',
      keywords: ['planning', 'scope', 'schedule', 'cost', 'risk', 'quality'],
      sections: [
        {
          id: 'PMBOK-CH3-S1',
          title: 'Develop Project Management Plan',
          page: 48,
          keywords: ['management plan', 'integration', 'comprehensive'],
          content: [
            {
              id: 'PMBOK-CH3-S1-P1',
              type: 'paragraph',
              text: 'Develop Project Management Plan is the process of defining, preparing, and coordinating all plan components and consolidating them into an integrated project management plan.'
            },
            {
              id: 'PMBOK-CH3-S1-P2',
              type: 'paragraph',
              text: 'The project management plan defines how the project is executed, monitored, controlled, and closed. The plan content varies depending on the application area and complexity of the project.'
            }
          ]
        },
        {
          id: 'PMBOK-CH3-S2',
          title: 'Plan Scope Management',
          page: 60,
          keywords: ['scope', 'requirements', 'WBS', 'deliverables'],
          content: [
            {
              id: 'PMBOK-CH3-S2-P1',
              type: 'paragraph',
              text: 'Plan Scope Management is the process of creating a scope management plan that documents how the project and product scope will be defined, validated, and controlled.'
            },
            {
              id: 'PMBOK-CH3-S2-P2',
              type: 'heading',
              text: 'Scope Management Components'
            },
            {
              id: 'PMBOK-CH3-S2-P3',
              type: 'bullet',
              text: 'Collect Requirements: The process of determining, documenting, and managing stakeholder needs and requirements'
            },
            {
              id: 'PMBOK-CH3-S2-P4',
              type: 'bullet',
              text: 'Define Scope: The process of developing a detailed description of the project and product'
            },
            {
              id: 'PMBOK-CH3-S2-P5',
              type: 'bullet',
              text: 'Create WBS: The process of subdividing project deliverables into smaller, manageable components'
            }
          ]
        },
        {
          id: 'PMBOK-CH3-S3',
          title: 'Plan Risk Management',
          page: 105,
          keywords: ['risk', 'uncertainty', 'threat', 'opportunity', 'mitigation'],
          content: [
            {
              id: 'PMBOK-CH3-S3-P1',
              type: 'paragraph',
              text: 'Plan Risk Management is the process of defining how to conduct risk management activities for a project. Careful and explicit planning enhances the probability of success for the other five risk management processes.'
            },
            {
              id: 'PMBOK-CH3-S3-P2',
              type: 'paragraph',
              text: 'Project risk is an uncertain event or condition that, if it occurs, has a positive or negative effect on one or more project objectives. Risks include both threats (negative risks) and opportunities (positive risks).'
            },
            {
              id: 'PMBOK-CH3-S3-P3',
              type: 'heading',
              text: 'Risk Management Processes'
            },
            {
              id: 'PMBOK-CH3-S3-P4',
              type: 'bullet',
              text: 'Identify Risks: Determining which risks may affect the project and documenting their characteristics'
            },
            {
              id: 'PMBOK-CH3-S3-P5',
              type: 'bullet',
              text: 'Perform Qualitative Risk Analysis: Prioritizing risks for further analysis or action'
            },
            {
              id: 'PMBOK-CH3-S3-P6',
              type: 'bullet',
              text: 'Plan Risk Responses: Developing options and actions to enhance opportunities and reduce threats'
            }
          ]
        }
      ]
    }
  ]
};

// PRINCE2 - Structured Content (Sample)
export const prince2Content: StructuredStandard = {
  id: 'prince2',
  title: 'Managing Successful Projects with PRINCE2',
  shortName: 'PRINCE2',
  version: '7th Edition',
  description: 'A process-based method for effective project management',
  totalPages: 367,
  chapters: [
    {
      id: 'PRINCE2-CH1',
      title: 'Introduction to PRINCE2',
      page: 1,
      description: 'Overview of PRINCE2 methodology and its structure',
      keywords: ['introduction', 'methodology', 'framework', 'principles'],
      sections: [
        {
          id: 'PRINCE2-CH1-S1',
          title: 'What is PRINCE2?',
          page: 3,
          keywords: ['definition', 'PRINCE2', 'method'],
          content: [
            {
              id: 'PRINCE2-CH1-S1-P1',
              type: 'paragraph',
              text: 'PRINCE2 (PRojects IN Controlled Environments) is a structured project management method based on experience drawn from thousands of projects and from the contributions of countless project sponsors, project managers, and project teams.'
            },
            {
              id: 'PRINCE2-CH1-S1-P2',
              type: 'paragraph',
              text: 'PRINCE2 emphasizes dividing projects into manageable and controllable stages. It is a process-based approach for project management, providing an easily tailored and scalable method for the management of all types of projects.'
            }
          ]
        }
      ]
    },
    {
      id: 'PRINCE2-CH2',
      title: 'The Seven Principles',
      page: 20,
      description: 'Core principles that guide PRINCE2 projects',
      keywords: ['principles', 'foundation', 'best practices', 'guidelines'],
      sections: [
        {
          id: 'PRINCE2-CH2-S1',
          title: 'Continued Business Justification',
          page: 22,
          keywords: ['business case', 'justification', 'viability'],
          content: [
            {
              id: 'PRINCE2-CH2-S1-P1',
              type: 'paragraph',
              text: 'A PRINCE2 project has continued business justification. This means there is a justifiable reason to start the project, and that justification remains valid throughout the life of the project.'
            },
            {
              id: 'PRINCE2-CH2-S1-P2',
              type: 'paragraph',
              text: 'The business case drives all decision-making. If the business case becomes invalid, the project should be stopped. This principle ensures that projects deliver value and remain aligned with organizational objectives.'
            }
          ]
        },
        {
          id: 'PRINCE2-CH2-S2',
          title: 'Learn from Experience',
          page: 28,
          keywords: ['lessons', 'learning', 'experience', 'continuous improvement'],
          content: [
            {
              id: 'PRINCE2-CH2-S2-P1',
              type: 'paragraph',
              text: 'PRINCE2 project teams learn from previous experience. Lessons are sought, recorded, and acted upon throughout the life of the project. This includes learning from both successes and failures.'
            },
            {
              id: 'PRINCE2-CH2-S2-P2',
              type: 'bullet',
              text: 'Lessons are captured at the start of the project from similar projects'
            },
            {
              id: 'PRINCE2-CH2-S2-P3',
              type: 'bullet',
              text: 'Lessons are reviewed and applied during the project'
            },
            {
              id: 'PRINCE2-CH2-S2-P4',
              type: 'bullet',
              text: 'Lessons are recorded at the end of the project for future use'
            }
          ]
        }
      ]
    }
  ]
};

// ISO 21500 - Structured Content (Sample)
export const iso21500Content: StructuredStandard = {
  id: 'iso',
  title: 'ISO 21500:2021 - Project, Programme and Portfolio Management',
  shortName: 'ISO 21500',
  version: '2021',
  description: 'International standard for project management guidance',
  totalPages: 98,
  chapters: [
    {
      id: 'ISO-CH1',
      title: 'Scope',
      page: 1,
      description: 'Defines the scope and applicability of the standard',
      keywords: ['scope', 'applicability', 'purpose'],
      sections: [
        {
          id: 'ISO-CH1-S1',
          title: 'Purpose and Field of Application',
          page: 2,
          keywords: ['purpose', 'application', 'guidance'],
          content: [
            {
              id: 'ISO-CH1-S1-P1',
              type: 'paragraph',
              text: 'This document provides guidance for project management and can be used by any type of organization, including public, private or community organizations, and for any type of project, irrespective of complexity, size, or duration.'
            },
            {
              id: 'ISO-CH1-S1-P2',
              type: 'paragraph',
              text: 'This document provides high-level description of concepts and processes that are considered to form good practice in project management. Projects are placed in the context of programmes and project portfolios; however, this document does not provide detailed guidance on the management of programmes and project portfolios.'
            }
          ]
        }
      ]
    },
    {
      id: 'ISO-CH3',
      title: 'Terms and Definitions',
      page: 8,
      description: 'Key terminology used in project management',
      keywords: ['terms', 'definitions', 'glossary', 'terminology'],
      sections: [
        {
          id: 'ISO-CH3-S1',
          title: 'Project Management Terms',
          page: 10,
          keywords: ['project', 'stakeholder', 'deliverable', 'milestone'],
          content: [
            {
              id: 'ISO-CH3-S1-P1',
              type: 'heading',
              text: 'Key Definitions'
            },
            {
              id: 'ISO-CH3-S1-P2',
              type: 'paragraph',
              text: 'Project: Unique process consisting of a set of coordinated and controlled activities with start and finish dates, undertaken to achieve an objective conforming to specific requirements.'
            },
            {
              id: 'ISO-CH3-S1-P3',
              type: 'paragraph',
              text: 'Project Management: Application of methods, tools, techniques, and competencies to a project.'
            },
            {
              id: 'ISO-CH3-S1-P4',
              type: 'paragraph',
              text: 'Stakeholder: Person, group, or organization that has interests in, or can affect, be affected by, or perceive itself to be affected by, any aspect of the project.'
            }
          ]
        }
      ]
    }
  ]
};

// Load from JSON files at runtime
export const allStructuredStandards = [pmbokContent, prince2Content, iso21500Content];

// Function to load JSON content dynamically
export async function loadJSONContent(standardId: string): Promise<StructuredStandard | null> {
  try {
    const response = await fetch(`/data/content/${standardId}.json`);
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error(`Failed to load JSON for ${standardId}:`, error);
  }
  return null;
}

// Search function for structured content
export function searchStructuredContent(query: string): Array<{
  standard: StructuredStandard;
  chapter: ContentChapter;
  section: ContentSection;
  paragraph: ContentParagraph;
  relevance: number;
}> {
  const results: Array<{
    standard: StructuredStandard;
    chapter: ContentChapter;
    section: ContentSection;
    paragraph: ContentParagraph;
    relevance: number;
  }> = [];

  const searchTerm = query.toLowerCase();

  allStructuredStandards.forEach(standard => {
    standard.chapters.forEach(chapter => {
      chapter.sections.forEach(section => {
        section.content.forEach(paragraph => {
          const textMatch = paragraph.text.toLowerCase().includes(searchTerm);
          const titleMatch = section.title.toLowerCase().includes(searchTerm);
          const keywordMatch = section.keywords.some(kw => kw.toLowerCase().includes(searchTerm));

          if (textMatch || titleMatch || keywordMatch) {
            results.push({
              standard,
              chapter,
              section,
              paragraph,
              relevance: titleMatch ? 5 : textMatch ? 4 : keywordMatch ? 3 : 1,
            });
          }
        });
      });
    });
  });

  return results.sort((a, b) => b.relevance - a.relevance);
}
