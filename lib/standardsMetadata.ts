// Structured metadata for each standard with chapters, sections, and keywords

export interface Section {
  id: string;
  title: string;
  page: number;
  keywords: string[];
  subsections?: Section[];
}

export interface Chapter {
  id: string;
  title: string;
  page: number;
  keywords: string[];
  sections: Section[];
}

export interface StandardMetadata {
  id: string;
  title: string;
  shortName: string;
  description: string;
  totalPages: number;
  chapters: Chapter[];
  keywords: string[];
}

// PMBOK 7th Edition Structure (Process Groups Practice Guide)
// NOTE: All page numbers include 21-page offset (TOC pages 1-21 are actually PDF pages 22-42)
export const pmbokMetadata: StandardMetadata = {
  id: 'pmbok',
  title: 'PMBOK - Process Groups Practice Guide',
  shortName: 'PMBOK',
  description: 'Project Management Body of Knowledge - Process Groups Practice Guide',
  totalPages: 367,
  keywords: ['project management', 'processes', 'knowledge areas', 'PMI'],
  chapters: [
    {
      id: 'PMBOK-CH1',
      title: '1. Introduction',
      page: 22, // TOC page 1 + 21
      keywords: ['introduction', 'project management', 'overview'],
      sections: [
        { id: 'PMBOK-CH1-S1', title: '1.1 Project Management', page: 23, keywords: ['project management', 'definition'] },
        { id: 'PMBOK-CH1-S2', title: '1.2 Projects', page: 26, keywords: ['projects', 'characteristics'] },
        { id: 'PMBOK-CH1-S3', title: '1.3 Programs and Program Management', page: 30, keywords: ['programs', 'management'] },
        { id: 'PMBOK-CH1-S4', title: '1.4 Portfolios and Portfolio Management', page: 30, keywords: ['portfolios'] },
        { id: 'PMBOK-CH1-S5', title: '1.5 Relationship Among Portfolios, Programs, and Projects', page: 30, keywords: ['relationships'] },
        { id: 'PMBOK-CH1-S6', title: '1.6 Organizational Project Management (OPM)', page: 33, keywords: ['OPM', 'organizational'] },
        { id: 'PMBOK-CH1-S7', title: '1.7 Project Components and Considerations', page: 34, keywords: ['components', 'life cycles'] },
        { id: 'PMBOK-CH1-S8', title: '1.8 Project Management Data and Information', page: 44, keywords: ['data', 'information'] },
        { id: 'PMBOK-CH1-S9', title: '1.9 Tailoring', page: 46, keywords: ['tailoring', 'adaptation'] },
        { id: 'PMBOK-CH1-S10', title: '1.10 Benefits Management and Business Documents', page: 48, keywords: ['benefits', 'business case'] },
        { id: 'PMBOK-CH1-S11', title: '1.11 Project Charter and Management Plan', page: 52, keywords: ['charter', 'plan'] },
        { id: 'PMBOK-CH1-S12', title: '1.12 Project Success Measures', page: 55, keywords: ['success', 'measures'] },
      ],
    },
    {
      id: 'PMBOK-CH2',
      title: '2. The Project Environment',
      page: 58, // TOC page 37 + 21
      keywords: ['environment', 'enterprise', 'governance'],
      sections: [
        { id: 'PMBOK-CH2-S1', title: '2.1 Enterprise Environmental Factors', page: 59, keywords: ['EEF', 'environmental factors'] },
        { id: 'PMBOK-CH2-S2', title: '2.2 Organizational Process Assets', page: 60, keywords: ['OPA', 'process assets'] },
        { id: 'PMBOK-CH2-S3', title: '2.3 Governance', page: 63, keywords: ['governance', 'oversight'] },
        { id: 'PMBOK-CH2-S4', title: '2.4 Management Elements', page: 65, keywords: ['management', 'elements'] },
        { id: 'PMBOK-CH2-S5', title: '2.5 Organizational Structures', page: 66, keywords: ['organizational structures'] },
        { id: 'PMBOK-CH2-S6', title: '2.6 Project Management Office', page: 69, keywords: ['PMO', 'office'] },
      ],
    },
    {
      id: 'PMBOK-CH3',
      title: '3. Role of the Project Manager',
      page: 72, // TOC page 51 + 21
      keywords: ['project manager', 'role', 'competences'],
      sections: [
        { id: 'PMBOK-CH3-S1', title: '3.1 Project Manager\'s Sphere of Influence', page: 73, keywords: ['sphere', 'influence'] },
        { id: 'PMBOK-CH3-S2', title: '3.2 Project Manager Competences', page: 79, keywords: ['competences', 'skills'] },
        { id: 'PMBOK-CH3-S3', title: '3.3 Qualities and Skills of a Leader', page: 81, keywords: ['leadership', 'qualities'] },
        { id: 'PMBOK-CH3-S4', title: '3.4 Performing Integration', page: 87, keywords: ['integration', 'coordination'] },
      ],
    },
    {
      id: 'PMBOK-CH4',
      title: '4. Initiating Process Group',
      page: 90, // TOC page 69 + 21
      keywords: ['initiating', 'charter', 'stakeholders'],
      sections: [
        { id: 'PMBOK-CH4-S1', title: '4.1 Develop Project Charter', page: 92, keywords: ['charter', 'authorization'] },
        { id: 'PMBOK-CH4-S2', title: '4.2 Identify Stakeholders', page: 94, keywords: ['stakeholders', 'identification'] },
      ],
    },
    {
      id: 'PMBOK-CH5',
      title: '5. Planning Process Group',
      page: 98, // TOC page 77 + 21
      keywords: ['planning', 'management plan', 'baseline'],
      sections: [
        { id: 'PMBOK-CH5-S1', title: '5.1 Develop Project Management Plan', page: 99, keywords: ['management plan'] },
        { id: 'PMBOK-CH5-S2', title: '5.2 Plan Scope Management', page: 102, keywords: ['scope management'] },
        { id: 'PMBOK-CH5-S3', title: '5.3 Collect Requirements', page: 104, keywords: ['requirements'] },
        { id: 'PMBOK-CH5-S4', title: '5.4 Define Scope', page: 106, keywords: ['scope definition'] },
        { id: 'PMBOK-CH5-S5', title: '5.5 Create WBS', page: 108, keywords: ['WBS', 'work breakdown structure'] },
        { id: 'PMBOK-CH5-S6', title: '5.6 Plan Schedule Management', page: 110, keywords: ['schedule management'] },
        { id: 'PMBOK-CH5-S7', title: '5.7 Define Activities', page: 111, keywords: ['activities', 'define'] },
        { id: 'PMBOK-CH5-S8', title: '5.8 Sequence Activities', page: 113, keywords: ['sequence', 'dependencies'] },
        { id: 'PMBOK-CH5-S9', title: '5.9 Estimate Activity Durations', page: 115, keywords: ['duration', 'estimates'] },
        { id: 'PMBOK-CH5-S10', title: '5.10 Develop Schedule', page: 118, keywords: ['schedule development'] },
        { id: 'PMBOK-CH5-S11', title: '5.11 Plan Cost Management', page: 120, keywords: ['cost management'] },
        { id: 'PMBOK-CH5-S12', title: '5.12 Estimate Costs', page: 121, keywords: ['cost estimates'] },
        { id: 'PMBOK-CH5-S13', title: '5.13 Determine Budget', page: 124, keywords: ['budget', 'baseline'] },
        { id: 'PMBOK-CH5-S14', title: '5.14 Plan Quality Management', page: 126, keywords: ['quality planning'] },
        { id: 'PMBOK-CH5-S15', title: '5.15 Plan Resource Management', page: 128, keywords: ['resource planning'] },
        { id: 'PMBOK-CH5-S16', title: '5.16 Estimate Activity Resources', page: 130, keywords: ['resource estimates'] },
        { id: 'PMBOK-CH5-S17', title: '5.17 Plan Communications Management', page: 132, keywords: ['communications planning'] },
        { id: 'PMBOK-CH5-S18', title: '5.18 Plan Risk Management', page: 134, keywords: ['risk planning'] },
        { id: 'PMBOK-CH5-S19', title: '5.19 Identify Risks', page: 136, keywords: ['risk identification'] },
        { id: 'PMBOK-CH5-S20', title: '5.20 Perform Qualitative Risk Analysis', page: 138, keywords: ['qualitative', 'risk analysis'] },
        { id: 'PMBOK-CH5-S21', title: '5.21 Perform Quantitative Risk Analysis', page: 141, keywords: ['quantitative', 'risk analysis'] },
        { id: 'PMBOK-CH5-S22', title: '5.22 Plan Risk Responses', page: 143, keywords: ['risk responses', 'mitigation'] },
        { id: 'PMBOK-CH5-S23', title: '5.23 Plan Procurement Management', page: 146, keywords: ['procurement planning'] },
        { id: 'PMBOK-CH5-S24', title: '5.24 Plan Stakeholder Engagement', page: 150, keywords: ['stakeholder engagement'] },
      ],
    },
    {
      id: 'PMBOK-CH6',
      title: '6. Executing Process Group',
      page: 154, // TOC page 133 + 21
      keywords: ['executing', 'deliverables', 'team'],
      sections: [
        { id: 'PMBOK-CH6-S1', title: '6.1 Direct and Manage Project Work', page: 155, keywords: ['direct', 'manage work'] },
        { id: 'PMBOK-CH6-S2', title: '6.2 Manage Project Knowledge', page: 158, keywords: ['knowledge management'] },
        { id: 'PMBOK-CH6-S3', title: '6.3 Manage Quality', page: 161, keywords: ['quality management'] },
        { id: 'PMBOK-CH6-S4', title: '6.4 Acquire Resources', page: 164, keywords: ['acquire resources'] },
        { id: 'PMBOK-CH6-S5', title: '6.5 Develop Team', page: 166, keywords: ['team development'] },
        { id: 'PMBOK-CH6-S6', title: '6.6 Manage Team', page: 171, keywords: ['team management'] },
        { id: 'PMBOK-CH6-S7', title: '6.7 Manage Communications', page: 173, keywords: ['communications'] },
        { id: 'PMBOK-CH6-S8', title: '6.8 Implement Risk Responses', page: 175, keywords: ['risk responses'] },
        { id: 'PMBOK-CH6-S9', title: '6.9 Conduct Procurements', page: 177, keywords: ['procurements', 'contracts'] },
        { id: 'PMBOK-CH6-S10', title: '6.10 Manage Stakeholder Engagement', page: 180, keywords: ['stakeholder engagement'] },
      ],
    },
    {
      id: 'PMBOK-CH7',
      title: '7. Monitoring and Controlling Process Group',
      page: 182, // TOC page 161 + 21
      keywords: ['monitoring', 'controlling', 'tracking'],
      sections: [
        { id: 'PMBOK-CH7-S1', title: '7.1 Monitor and Control Project Work', page: 183, keywords: ['monitor', 'control work'] },
        { id: 'PMBOK-CH7-S2', title: '7.2 Perform Integrated Change Control', page: 186, keywords: ['change control'] },
        { id: 'PMBOK-CH7-S3', title: '7.3 Validate Scope', page: 190, keywords: ['validate scope'] },
        { id: 'PMBOK-CH7-S4', title: '7.4 Control Scope', page: 192, keywords: ['control scope'] },
        { id: 'PMBOK-CH7-S5', title: '7.5 Control Schedule', page: 194, keywords: ['control schedule'] },
        { id: 'PMBOK-CH7-S6', title: '7.6 Control Costs', page: 197, keywords: ['control costs'] },
        { id: 'PMBOK-CH7-S7', title: '7.7 Control Quality', page: 200, keywords: ['control quality'] },
        { id: 'PMBOK-CH7-S8', title: '7.8 Control Resources', page: 202, keywords: ['control resources'] },
        { id: 'PMBOK-CH7-S9', title: '7.9 Monitor Communications', page: 205, keywords: ['monitor communications'] },
        { id: 'PMBOK-CH7-S10', title: '7.10 Monitor Risks', page: 207, keywords: ['monitor risks'] },
        { id: 'PMBOK-CH7-S11', title: '7.11 Control Procurements', page: 209, keywords: ['control procurements'] },
        { id: 'PMBOK-CH7-S12', title: '7.12 Monitor Stakeholder Engagement', page: 213, keywords: ['monitor stakeholders'] },
      ],
    },
    {
      id: 'PMBOK-CH8',
      title: '8. Closing Process Group',
      page: 216, // TOC page 195 + 21
      keywords: ['closing', 'completion', 'closure'],
      sections: [
        { id: 'PMBOK-CH8-S1', title: '8.1 Close Project or Phase', page: 217, keywords: ['close project', 'closure'] },
      ],
    },
    {
      id: 'PMBOK-CH9',
      title: '9. Inputs and Outputs',
      page: 222, // TOC page 201 + 21
      keywords: ['inputs', 'outputs', 'ITTO'],
      sections: [
        { id: 'PMBOK-CH9-S1', title: 'Process Inputs and Outputs Reference', page: 223, keywords: ['reference', 'ITTO'] },
      ],
    },
    {
      id: 'PMBOK-CH10',
      title: '10. Tools and Techniques',
      page: 266, // TOC page 245 + 21
      keywords: ['tools', 'techniques', 'methods'],
      sections: [
        { id: 'PMBOK-CH10-S1', title: 'Tools and Techniques Reference', page: 267, keywords: ['tools', 'reference'] },
      ],
    },
    {
      id: 'PMBOK-CH11',
      title: 'References',
      page: 336, // TOC page 315 + 21
      keywords: ['references', 'bibliography'],
      sections: [
        { id: 'PMBOK-CH11-S1', title: 'Bibliography', page: 337, keywords: ['bibliography', 'sources'] },
      ],
    },
    {
      id: 'PMBOK-CH12',
      title: 'Appendix X1: Contributors and Reviewers',
      page: 338, // TOC page 317 + 21
      keywords: ['contributors', 'reviewers', 'acknowledgments'],
      sections: [
        { id: 'PMBOK-CH12-S1', title: 'Reviewers', page: 338, keywords: ['reviewers'] },
        { id: 'PMBOK-CH12-S2', title: 'PMI Staff', page: 338, keywords: ['PMI staff'] },
      ],
    },
    {
      id: 'PMBOK-CH13',
      title: 'Glossary',
      page: 340, // TOC page 319 + 21
      keywords: ['glossary', 'terms', 'definitions'],
      sections: [
        { id: 'PMBOK-CH13-S1', title: 'Inclusions and Exclusions', page: 340, keywords: ['inclusions', 'exclusions'] },
        { id: 'PMBOK-CH13-S2', title: 'Common Acronyms', page: 341, keywords: ['acronyms'] },
        { id: 'PMBOK-CH13-S3', title: 'Definitions', page: 343, keywords: ['definitions', 'terms'] },
      ],
    },
  ],
};

// PRINCE2 7th Edition Structure
export const prince2Metadata: StandardMetadata = {
  id: 'prince2',
  title: 'Managing Successful Projects with PRINCE2',
  shortName: 'PRINCE2',
  description: 'PRINCE2 7th Edition Project Management Methodology',
  totalPages: 367,
  keywords: ['project management', 'principles', 'themes', 'processes'],
  chapters: [
    {
      id: 'PRINCE2-CH1',
      title: '1 Introduction',
      page: 21, // TOC: 1
      keywords: ['introduction', 'overview', 'project', 'context'],
      sections: [
        { id: 'PRINCE2-CH1-S1', title: '1.1 Introduction', page: 22, keywords: ['introduction'] },
        { id: 'PRINCE2-CH1-S2', title: '1.2 Structure of the official book', page: 23, keywords: ['structure', 'book'] },
        { id: 'PRINCE2-CH1-S3', title: '1.3 What is a project?', page: 25, keywords: ['project', 'definition'] },
        { id: 'PRINCE2-CH1-S4', title: '1.4 What is project management?', page: 26, keywords: ['project management'] },
        { id: 'PRINCE2-CH1-S5', title: '1.5 The project context', page: 27, keywords: ['context', 'environment'] },
        { id: 'PRINCE2-CH1-S6', title: '1.6 Features and benefits of PRINCE2', page: 32, keywords: ['features', 'benefits'] },
        { id: 'PRINCE2-CH1-S7', title: '1.7 Example scenarios', page: 32, keywords: ['examples', 'scenarios'] },
      ],
    },
    {
      id: 'PRINCE2-CH2',
      title: '2 Principles',
      page: 39, // TOC: 19
      keywords: ['principles', 'foundation'],
      sections: [
        { id: 'PRINCE2-CH2-S1', title: '2.1 Ensure continued business justification', page: 41, keywords: ['business justification'] },
        { id: 'PRINCE2-CH2-S2', title: '2.2 Learn from experience', page: 42, keywords: ['learn', 'experience'] },
        { id: 'PRINCE2-CH2-S3', title: '2.3 Define roles, responsibilities, and relationships', page: 44, keywords: ['roles', 'responsibilities'] },
        { id: 'PRINCE2-CH2-S4', title: '2.4 Manage by exception', page: 45, keywords: ['exception', 'tolerance'] },
        { id: 'PRINCE2-CH2-S5', title: '2.5 Manage by stages', page: 47, keywords: ['stages', 'phases'] },
        { id: 'PRINCE2-CH2-S6', title: '2.6 Focus on products', page: 48, keywords: ['products', 'deliverables'] },
        { id: 'PRINCE2-CH2-S7', title: '2.7 Tailor to suit the project', page: 49, keywords: ['tailor', 'adapt'] },
      ],
    },
    {
      id: 'PRINCE2-CH3',
      title: '3 People',
      page: 51, // TOC: 31
      keywords: ['people', 'team', 'leadership', 'communication'],
      sections: [
        { id: 'PRINCE2-CH3-S1', title: '3.1 Context', page: 52, keywords: ['context', 'people'] },
        { id: 'PRINCE2-CH3-S2', title: '3.2 Leading successful change', page: 54, keywords: ['change', 'leadership'] },
        { id: 'PRINCE2-CH3-S3', title: '3.3 Leading successful teams', page: 59, keywords: ['teams', 'leadership'] },
        { id: 'PRINCE2-CH3-S4', title: '3.4 Communication', page: 62, keywords: ['communication'] },
        { id: 'PRINCE2-CH3-S5', title: '3.5 People are central to the method', page: 65, keywords: ['people', 'central'] },
      ],
    },
    {
      id: 'PRINCE2-CH4',
      title: '4 Introduction to PRINCE2 Practices',
      page: 69, // TOC: 49
      keywords: ['practices', 'introduction', 'management products'],
      sections: [
        { id: 'PRINCE2-CH4-S1', title: '4.1 The PRINCE2 practices', page: 70, keywords: ['practices'] },
        { id: 'PRINCE2-CH4-S2', title: '4.2 Applying the practices', page: 71, keywords: ['applying', 'practices'] },
        { id: 'PRINCE2-CH4-S3', title: '4.3 Management products', page: 72, keywords: ['management products'] },
        { id: 'PRINCE2-CH4-S4', title: '4.4 Format of the practice chapters', page: 74, keywords: ['format', 'chapters'] },
      ],
    },
    {
      id: 'PRINCE2-CH5',
      title: '5 Business case',
      page: 75, // TOC: 55
      keywords: ['business case', 'justification', 'viability'],
      sections: [
        { id: 'PRINCE2-CH5-S1', title: '5.1 Purpose', page: 76, keywords: ['purpose'] },
        { id: 'PRINCE2-CH5-S2', title: '5.2 Guidance for effective business case management', page: 78, keywords: ['guidance', 'management'] },
        { id: 'PRINCE2-CH5-S3', title: '5.3 Techniques', page: 80, keywords: ['techniques'] },
        { id: 'PRINCE2-CH5-S4', title: '5.4 Applying the practice', page: 85, keywords: ['applying'] },
        { id: 'PRINCE2-CH5-S5', title: '5.5 Management products to support the practice', page: 88, keywords: ['management products'] },
        { id: 'PRINCE2-CH5-S6', title: '5.6 Focus of key roles for the practice', page: 91, keywords: ['roles'] },
        { id: 'PRINCE2-CH5-S7', title: '5.7 Key relationships with principles', page: 92, keywords: ['principles', 'relationships'] },
      ],
    },
    {
      id: 'PRINCE2-CH6',
      title: '6 Organizing',
      page: 93, // TOC: 73
      keywords: ['organizing', 'organization', 'structure', 'roles'],
      sections: [
        { id: 'PRINCE2-CH6-S1', title: '6.1 Purpose', page: 94, keywords: ['purpose'] },
        { id: 'PRINCE2-CH6-S2', title: '6.2 Guidance for effective organizing', page: 94, keywords: ['guidance', 'organizing'] },
        { id: 'PRINCE2-CH6-S3', title: '6.3 Techniques', page: 103, keywords: ['techniques'] },
        { id: 'PRINCE2-CH6-S4', title: '6.4 Applying the practice', page: 108, keywords: ['applying'] },
        { id: 'PRINCE2-CH6-S5', title: '6.5 Management products to support the practice', page: 112, keywords: ['management products'] },
        { id: 'PRINCE2-CH6-S6', title: '6.6 Focus of key roles for the practice', page: 113, keywords: ['roles'] },
        { id: 'PRINCE2-CH6-S7', title: '6.7 Key relationships with principles', page: 115, keywords: ['principles'] },
      ],
    },
    {
      id: 'PRINCE2-CH7',
      title: '7 Plans',
      page: 117, // TOC: 97
      keywords: ['plans', 'planning', 'scheduling'],
      sections: [
        { id: 'PRINCE2-CH7-S1', title: '7.1 Purpose', page: 118, keywords: ['purpose'] },
        { id: 'PRINCE2-CH7-S2', title: '7.2 Guidance for effective planning', page: 119, keywords: ['guidance', 'planning'] },
        { id: 'PRINCE2-CH7-S3', title: '7.3 Techniques', page: 127, keywords: ['techniques'] },
        { id: 'PRINCE2-CH7-S4', title: '7.4 Applying the practice', page: 138, keywords: ['applying'] },
        { id: 'PRINCE2-CH7-S5', title: '7.5 Management products to support the practice', page: 141, keywords: ['management products'] },
        { id: 'PRINCE2-CH7-S6', title: '7.6 Focus of key roles for the practice', page: 144, keywords: ['roles'] },
        { id: 'PRINCE2-CH7-S7', title: '7.7 Key relationships with principles', page: 145, keywords: ['principles'] },
      ],
    },
    {
      id: 'PRINCE2-CH8',
      title: '8 Quality',
      page: 147, // TOC: 127
      keywords: ['quality', 'standards', 'assurance'],
      sections: [
        { id: 'PRINCE2-CH8-S1', title: '8.1 Purpose', page: 148, keywords: ['purpose'] },
        { id: 'PRINCE2-CH8-S2', title: '8.2 Guidance for effective quality management', page: 150, keywords: ['guidance', 'quality'] },
        { id: 'PRINCE2-CH8-S3', title: '8.3 Techniques', page: 155, keywords: ['techniques'] },
        { id: 'PRINCE2-CH8-S4', title: '8.4 Applying the practice', page: 160, keywords: ['applying'] },
        { id: 'PRINCE2-CH8-S5', title: '8.5 Management products to support the practice', page: 163, keywords: ['management products'] },
        { id: 'PRINCE2-CH8-S6', title: '8.6 Focus of key roles for the practice', page: 165, keywords: ['roles'] },
        { id: 'PRINCE2-CH8-S7', title: '8.7 Key relationships with principles', page: 166, keywords: ['principles'] },
      ],
    },
    {
      id: 'PRINCE2-CH9',
      title: '9 Risk',
      page: 167, // TOC: 147
      keywords: ['risk', 'uncertainty', 'management'],
      sections: [
        { id: 'PRINCE2-CH9-S1', title: '9.1 Purpose', page: 168, keywords: ['purpose'] },
        { id: 'PRINCE2-CH9-S2', title: '9.2 Guidance for effective risk management', page: 169, keywords: ['guidance', 'risk'] },
        { id: 'PRINCE2-CH9-S3', title: '9.3 Techniques', page: 175, keywords: ['techniques'] },
        { id: 'PRINCE2-CH9-S4', title: '9.4 Applying the practice', page: 180, keywords: ['applying'] },
        { id: 'PRINCE2-CH9-S5', title: '9.5 Management products to support the practice', page: 182, keywords: ['management products'] },
        { id: 'PRINCE2-CH9-S6', title: '9.6 Focus of key roles for the practice', page: 184, keywords: ['roles'] },
        { id: 'PRINCE2-CH9-S7', title: '9.7 Key relationships with principles', page: 185, keywords: ['principles'] },
      ],
    },
    {
      id: 'PRINCE2-CH10',
      title: '10 Issues',
      page: 187, // TOC: 167
      keywords: ['issues', 'problems', 'change control'],
      sections: [
        { id: 'PRINCE2-CH10-S1', title: '10.1 Purpose', page: 188, keywords: ['purpose'] },
        { id: 'PRINCE2-CH10-S2', title: '10.2 Guidance for effective issue management', page: 189, keywords: ['guidance', 'issues'] },
        { id: 'PRINCE2-CH10-S3', title: '10.3 Techniques', page: 193, keywords: ['techniques'] },
        { id: 'PRINCE2-CH10-S4', title: '10.4 Applying the practice', page: 197, keywords: ['applying'] },
        { id: 'PRINCE2-CH10-S5', title: '10.5 Management products to support the practice', page: 200, keywords: ['management products'] },
        { id: 'PRINCE2-CH10-S6', title: '10.6 Focus of key roles for the practice', page: 202, keywords: ['roles'] },
        { id: 'PRINCE2-CH10-S7', title: '10.7 Key relationships with principles', page: 203, keywords: ['principles'] },
      ],
    },
    {
      id: 'PRINCE2-CH11',
      title: '11 Progress',
      page: 205, // TOC: 185
      keywords: ['progress', 'monitoring', 'control'],
      sections: [
        { id: 'PRINCE2-CH11-S1', title: '11.1 Purpose', page: 206, keywords: ['purpose'] },
        { id: 'PRINCE2-CH11-S2', title: '11.2 Guidance for effective progress management', page: 207, keywords: ['guidance', 'progress'] },
        { id: 'PRINCE2-CH11-S3', title: '11.3 Techniques: progress management', page: 216, keywords: ['techniques'] },
        { id: 'PRINCE2-CH11-S4', title: '11.4 Applying the progress practice', page: 222, keywords: ['applying'] },
        { id: 'PRINCE2-CH11-S5', title: '11.5 Management products to support the practice', page: 224, keywords: ['management products'] },
        { id: 'PRINCE2-CH11-S6', title: '11.6 Focus of key roles for the practice', page: 229, keywords: ['roles'] },
        { id: 'PRINCE2-CH11-S7', title: '11.7 Key relationships with principles', page: 231, keywords: ['principles'] },
      ],
    },
    {
      id: 'PRINCE2-CH12',
      title: '12 Introduction to PRINCE2 Processes',
      page: 233, // TOC: 213
      keywords: ['processes', 'introduction', 'journey'],
      sections: [
        { id: 'PRINCE2-CH12-S1', title: '12.1 The PRINCE2 journey', page: 235, keywords: ['journey', 'lifecycle'] },
        { id: 'PRINCE2-CH12-S2', title: '12.2 The PRINCE2 process model', page: 236, keywords: ['process model'] },
        { id: 'PRINCE2-CH12-S3', title: '12.3 Format of the process chapters', page: 238, keywords: ['format', 'chapters'] },
      ],
    },
    {
      id: 'PRINCE2-CH13',
      title: '13 Starting up a project',
      page: 239, // TOC: 219
      keywords: ['starting up', 'startup', 'initiation'],
      sections: [
        { id: 'PRINCE2-CH13-S1', title: '13.1 Purpose', page: 240, keywords: ['purpose'] },
        { id: 'PRINCE2-CH13-S2', title: '13.2 Objectives', page: 240, keywords: ['objectives'] },
        { id: 'PRINCE2-CH13-S3', title: '13.3 Context', page: 241, keywords: ['context'] },
        { id: 'PRINCE2-CH13-S4', title: '13.4 Activities', page: 242, keywords: ['activities'] },
        { id: 'PRINCE2-CH13-S5', title: '13.5 Applying the process', page: 245, keywords: ['applying'] },
        { id: 'PRINCE2-CH13-S6', title: '13.6 Responsibilities', page: 246, keywords: ['responsibilities'] },
        { id: 'PRINCE2-CH13-S7', title: '13.7 Application of the practices to this process', page: 247, keywords: ['practices'] },
      ],
    },
    {
      id: 'PRINCE2-CH14',
      title: '14 Directing a project',
      page: 249, // TOC: 229
      keywords: ['directing', 'governance', 'board'],
      sections: [
        { id: 'PRINCE2-CH14-S1', title: '14.1 Purpose', page: 250, keywords: ['purpose'] },
        { id: 'PRINCE2-CH14-S2', title: '14.2 Objectives', page: 250, keywords: ['objectives'] },
        { id: 'PRINCE2-CH14-S3', title: '14.3 Context', page: 250, keywords: ['context'] },
        { id: 'PRINCE2-CH14-S4', title: '14.4 Activities', page: 252, keywords: ['activities'] },
        { id: 'PRINCE2-CH14-S5', title: '14.5 Applying the process', page: 256, keywords: ['applying'] },
        { id: 'PRINCE2-CH14-S6', title: '14.6 Responsibilities', page: 256, keywords: ['responsibilities'] },
        { id: 'PRINCE2-CH14-S7', title: '14.7 Application of the practices to this process', page: 257, keywords: ['practices'] },
      ],
    },
    {
      id: 'PRINCE2-CH15',
      title: '15 Initiating a project',
      page: 259, // TOC: 239
      keywords: ['initiating', 'initialization', 'setup'],
      sections: [
        { id: 'PRINCE2-CH15-S1', title: '15.1 Purpose', page: 260, keywords: ['purpose'] },
        { id: 'PRINCE2-CH15-S2', title: '15.2 Objectives', page: 260, keywords: ['objectives'] },
        { id: 'PRINCE2-CH15-S3', title: '15.3 Context', page: 261, keywords: ['context'] },
        { id: 'PRINCE2-CH15-S4', title: '15.4 Activities', page: 262, keywords: ['activities'] },
        { id: 'PRINCE2-CH15-S5', title: '15.5 Applying the process', page: 267, keywords: ['applying'] },
        { id: 'PRINCE2-CH15-S6', title: '15.6 Responsibilities', page: 268, keywords: ['responsibilities'] },
        { id: 'PRINCE2-CH15-S7', title: '15.7 Application of the practices to this process', page: 269, keywords: ['practices'] },
      ],
    },
    {
      id: 'PRINCE2-CH16',
      title: '16 Controlling a stage',
      page: 271, // TOC: 251
      keywords: ['controlling', 'stage', 'management'],
      sections: [
        { id: 'PRINCE2-CH16-S1', title: '16.1 Purpose', page: 272, keywords: ['purpose'] },
        { id: 'PRINCE2-CH16-S2', title: '16.2 Objectives', page: 272, keywords: ['objectives'] },
        { id: 'PRINCE2-CH16-S3', title: '16.3 Context', page: 273, keywords: ['context'] },
        { id: 'PRINCE2-CH16-S4', title: '16.4 Activities', page: 274, keywords: ['activities'] },
        { id: 'PRINCE2-CH16-S5', title: '16.5 Applying the process', page: 279, keywords: ['applying'] },
        { id: 'PRINCE2-CH16-S6', title: '16.6 Responsibilities', page: 279, keywords: ['responsibilities'] },
        { id: 'PRINCE2-CH16-S7', title: '16.7 Application of the practices to this process', page: 280, keywords: ['practices'] },
      ],
    },
    {
      id: 'PRINCE2-CH17',
      title: '17 Managing product delivery',
      page: 281, // TOC: 261
      keywords: ['product delivery', 'delivery', 'products'],
      sections: [
        { id: 'PRINCE2-CH17-S1', title: '17.1 Purpose', page: 282, keywords: ['purpose'] },
        { id: 'PRINCE2-CH17-S2', title: '17.2 Objectives', page: 282, keywords: ['objectives'] },
        { id: 'PRINCE2-CH17-S3', title: '17.3 Context', page: 283, keywords: ['context'] },
        { id: 'PRINCE2-CH17-S4', title: '17.4 Activities', page: 284, keywords: ['activities'] },
        { id: 'PRINCE2-CH17-S5', title: '17.5 Applying the process', page: 286, keywords: ['applying'] },
        { id: 'PRINCE2-CH17-S6', title: '17.6 Responsibilities', page: 287, keywords: ['responsibilities'] },
        { id: 'PRINCE2-CH17-S7', title: '17.7 Application of the practices to this process', page: 287, keywords: ['practices'] },
      ],
    },
    {
      id: 'PRINCE2-CH18',
      title: '18 Managing a stage boundary',
      page: 289, // TOC: 269
      keywords: ['stage boundary', 'transition', 'review'],
      sections: [
        { id: 'PRINCE2-CH18-S1', title: '18.1 Purpose', page: 290, keywords: ['purpose'] },
        { id: 'PRINCE2-CH18-S2', title: '18.2 Objectives', page: 290, keywords: ['objectives'] },
        { id: 'PRINCE2-CH18-S3', title: '18.3 Context', page: 291, keywords: ['context'] },
        { id: 'PRINCE2-CH18-S4', title: '18.4 Activities', page: 292, keywords: ['activities'] },
        { id: 'PRINCE2-CH18-S5', title: '18.5 Applying the process', page: 295, keywords: ['applying'] },
        { id: 'PRINCE2-CH18-S6', title: '18.6 Responsibilities', page: 295, keywords: ['responsibilities'] },
        { id: 'PRINCE2-CH18-S7', title: '18.7 Application of the practices to this process', page: 296, keywords: ['practices'] },
      ],
    },
    {
      id: 'PRINCE2-CH19',
      title: '19 Closing a project',
      page: 297, // TOC: 277
      keywords: ['closing', 'closure', 'completion'],
      sections: [
        { id: 'PRINCE2-CH19-S1', title: '19.1 Purpose', page: 298, keywords: ['purpose'] },
        { id: 'PRINCE2-CH19-S2', title: '19.2 Objectives', page: 298, keywords: ['objectives'] },
        { id: 'PRINCE2-CH19-S3', title: '19.3 Context', page: 299, keywords: ['context'] },
        { id: 'PRINCE2-CH19-S4', title: '19.4 Activities', page: 300, keywords: ['activities'] },
        { id: 'PRINCE2-CH19-S5', title: '19.5 Applying the process', page: 303, keywords: ['applying'] },
        { id: 'PRINCE2-CH19-S6', title: '19.6 Responsibilities', page: 303, keywords: ['responsibilities'] },
        { id: 'PRINCE2-CH19-S7', title: '19.7 Application of the practices to this process', page: 303, keywords: ['practices'] },
      ],
    },
    {
      id: 'PRINCE2-APPA',
      title: 'Appendix A: Management Products',
      page: 305, // TOC: 285
      keywords: ['appendix', 'management products', 'templates'],
      sections: [
        { id: 'PRINCE2-APPA-S1', title: 'Management Products', page: 305, keywords: ['management products'] },
      ],
    },
    {
      id: 'PRINCE2-APPB',
      title: 'Appendix B: Role Descriptions',
      page: 327, // TOC: 307
      keywords: ['appendix', 'roles', 'descriptions'],
      sections: [
        { id: 'PRINCE2-APPB-S1', title: 'Role Descriptions', page: 327, keywords: ['roles'] },
      ],
    },
    {
      id: 'PRINCE2-GLOSSARY',
      title: 'Glossary',
      page: 335, // TOC: 315
      keywords: ['glossary', 'terms', 'definitions'],
      sections: [
        { id: 'PRINCE2-GLOSSARY-S1', title: 'Glossary', page: 335, keywords: ['glossary'] },
      ],
    },
    {
      id: 'PRINCE2-INDEX',
      title: 'Index',
      page: 353, // TOC: 333
      keywords: ['index', 'reference'],
      sections: [
        { id: 'PRINCE2-INDEX-S1', title: 'Index', page: 353, keywords: ['index'] },
      ],
    },
  ],
};

// ISO 21500:2021 Structure
export const iso21500Metadata: StandardMetadata = {
  id: 'iso',
  title: 'ISO 21500:2021 - Project, Programme and Portfolio Management',
  shortName: 'ISO 21500',
  description: 'International Standard for Project Management Context and Concepts',
  totalPages: 19,
  keywords: ['ISO', 'international standard', 'project management', 'context', 'concepts'],
  chapters: [
    {
      id: 'ISO-CH0',
      title: 'Introduction',
      page: 5, // TOC: v + 6
      keywords: ['introduction', 'overview', 'purpose'],
      sections: [
        { id: 'ISO-CH0-S1', title: 'Introduction', page: 5, keywords: ['introduction'] },
      ],
    },
    {
      id: 'ISO-CH1',
      title: '1 Scope',
      page: 7, // TOC: 1 + 6
      keywords: ['scope', 'application', 'purpose'],
      sections: [
        { id: 'ISO-CH1-S1', title: '1 Scope', page: 7, keywords: ['scope'] },
      ],
    },
    {
      id: 'ISO-CH2',
      title: '2 Normative references',
      page: 7, // TOC: 1 + 6
      keywords: ['normative', 'references', 'standards'],
      sections: [
        { id: 'ISO-CH2-S1', title: '2 Normative references', page: 7, keywords: ['references'] },
      ],
    },
    {
      id: 'ISO-CH3',
      title: '3 Terms and definitions',
      page: 7, // TOC: 1 + 6
      keywords: ['terms', 'definitions', 'glossary'],
      sections: [
        { id: 'ISO-CH3-S1', title: '3 Terms and definitions', page: 7, keywords: ['terms', 'definitions'] },
      ],
    },
    {
      id: 'ISO-CH4',
      title: '4 Project, programme and portfolio management concepts',
      page: 9, // TOC: 3 + 6
      keywords: ['concepts', 'project', 'programme', 'portfolio'],
      sections: [
        { id: 'ISO-CH4-S1', title: '4.1 General', page: 9, keywords: ['general'] },
        { id: 'ISO-CH4-S2', title: '4.2 Projects, programmes and portfolios', page: 10, keywords: ['projects', 'programmes', 'portfolios'] },
        { id: 'ISO-CH4-S3', title: '4.3 Organizational environment', page: 11, keywords: ['organizational', 'environment'] },
        { id: 'ISO-CH4-S4', title: '4.4 External environment', page: 11, keywords: ['external', 'environment'] },
        { id: 'ISO-CH4-S5', title: '4.5 Strategy implementation', page: 12, keywords: ['strategy', 'implementation'] },
        { id: 'ISO-CH4-S6', title: '4.6 Integrated governance and management approaches', page: 13, keywords: ['governance', 'management'] },
      ],
    },
    {
      id: 'ISO-CH5',
      title: '5 Standards on project, programme and portfolio management',
      page: 14, // TOC: 8 + 6
      keywords: ['standards', 'project management', 'programme management', 'portfolio management'],
      sections: [
        { id: 'ISO-CH5-S1', title: '5.1 General', page: 14, keywords: ['general'] },
        { id: 'ISO-CH5-S2', title: '5.2 Overview', page: 15, keywords: ['overview'] },
        { id: 'ISO-CH5-S21', title: '5.2.1 Core standards', page: 15, keywords: ['core standards'] },
        { id: 'ISO-CH5-S22', title: '5.2.2 Supporting standards and vocabulary', page: 15, keywords: ['supporting standards', 'vocabulary'] },
        { id: 'ISO-CH5-S3', title: '5.3 Benefits of using standards', page: 16, keywords: ['benefits', 'standards'] },
        { id: 'ISO-CH5-S31', title: '5.3.1 General', page: 16, keywords: ['general', 'benefits'] },
        { id: 'ISO-CH5-S32', title: '5.3.2 Project management', page: 16, keywords: ['project management'] },
        { id: 'ISO-CH5-S33', title: '5.3.3 Programme management', page: 16, keywords: ['programme management'] },
        { id: 'ISO-CH5-S34', title: '5.3.4 Portfolio management', page: 16, keywords: ['portfolio management'] },
        { id: 'ISO-CH5-S35', title: '5.3.5 Governance', page: 17, keywords: ['governance'] },
        { id: 'ISO-CH5-S4', title: '5.4 Organizational considerations for selection', page: 17, keywords: ['organizational', 'selection'] },
      ],
    },
    {
      id: 'ISO-BIBLIO',
      title: 'Bibliography',
      page: 18, // TOC: 12 + 6
      keywords: ['bibliography', 'references'],
      sections: [
        { id: 'ISO-BIBLIO-S1', title: 'Bibliography', page: 18, keywords: ['bibliography'] },
      ],
    },
  ],
};


// All Standards
export const allStandards = [pmbokMetadata, prince2Metadata, iso21500Metadata];

// Search helper function
export function searchStandards(query: string): Array<{
  standard: StandardMetadata;
  chapter: Chapter;
  section?: Section;
  relevance: number;
}> {
  const results: Array<{
    standard: StandardMetadata;
    chapter: Chapter;
    section?: Section;
    relevance: number;
  }> = [];

  const searchTerm = query.toLowerCase();

  allStandards.forEach(standard => {
    // Search in standard keywords
    const standardMatch = standard.keywords.some(kw => kw.toLowerCase().includes(searchTerm));

    standard.chapters.forEach(chapter => {
      // Search in chapter title and keywords
      const chapterTitleMatch = chapter.title.toLowerCase().includes(searchTerm);
      const chapterKeywordMatch = chapter.keywords.some(kw => kw.toLowerCase().includes(searchTerm));

      if (chapterTitleMatch || chapterKeywordMatch || standardMatch) {
        results.push({
          standard,
          chapter,
          relevance: chapterTitleMatch ? 3 : chapterKeywordMatch ? 2 : 1,
        });
      }

      // Search in sections
      chapter.sections.forEach(section => {
        const sectionTitleMatch = section.title.toLowerCase().includes(searchTerm);
        const sectionKeywordMatch = section.keywords.some(kw => kw.toLowerCase().includes(searchTerm));

        if (sectionTitleMatch || sectionKeywordMatch) {
          results.push({
            standard,
            chapter,
            section,
            relevance: sectionTitleMatch ? 4 : sectionKeywordMatch ? 3 : 2,
          });
        }
      });
    });
  });

  // Sort by relevance
  return results.sort((a, b) => b.relevance - a.relevance);
}
