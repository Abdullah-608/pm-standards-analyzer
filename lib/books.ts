export interface Book {
  id: string;
  title: string;
  description: string;
  filename: string;
  category: string;
  thumbnail?: string;
  pageCount?: number;
}

export const books: Book[] = [
  {
    id: '1',
    title: 'PMBOK - Process Groups Practice Guide',
    description: 'Comprehensive guide to project management process groups by the Project Management Institute (PMI). Covers initiating, planning, executing, monitoring, and closing processes.',
    filename: 'Process Groups Practice Guide (PMI).pdf',
    category: 'PMBOK',
    pageCount: 0,
  },
  {
    id: '2',
    title: 'PRINCE2 - Managing Successful Projects',
    description: 'The definitive guide to PRINCE2 methodology by Andy Murray. Learn the 7 principles, 7 themes, and 7 processes for successful project management.',
    filename: 'Managing Successful Projects with PRINCE2® -- Andy Murray -- 7, 2023 -- PeopleCert International Limited.pdf',
    category: 'PRINCE2',
    pageCount: 0,
  },
  {
    id: '3',
    title: 'ISO 21500-2021 - Project, Programme and Portfolio Management',
    description: 'International standard for project, programme and portfolio management context and concepts. Provides guidance on project management principles and processes.',
    filename: 'ISO 21500-2021_ Project, programme and portfolio management - Context and concepts.pdf',
    category: 'ISO',
    pageCount: 0,
  },
];
