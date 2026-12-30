// ─── Experience Data ───────────────────────────────────────────────────────────
// Add, edit, or remove experience entries here.
// Each entry appears automatically in the Experience timeline.

import type { Experience } from '../types/experience';

export const experiences: Experience[] = [
  {
    id: 'immersive-fiesta-2026-chair',
    type: 'event',
    position: 'Event Chairperson — Immersive Fiesta 2026',
    organization: 'Multimedia Engineering Technology, PENS',
    startDate: '2026',
    description:
      'Led the annual Immersive Fiesta 2026 event featuring competitions, workshops, and a multimedia showcase.',
    responsibilities: [
      'Coordinated approximately 50 committee members across 6 divisions.',
      'Managed team coordination, operational needs, and end-to-end event preparation.',
      'Delivered an event engaging 104 competition participants and 120 workshop attendees.',
    ],
    achievements: ['Leadership', 'Team Coordination', 'Event Management', 'Project Management'],
    tags: ['Leadership', 'Team Coordination', 'Event Management', 'Project Management'],
  },
  {
    id: '3mt-media-management-leader',
    type: 'organization',
    position: 'Leader — Multimedia Engineering Media Management Team (3MT)',
    organization: 'Multimedia Engineering Technology, PENS',
    startDate: '2026',
    endDate: '2027',
    description:
      'Led the media and information management team for the Multimedia Engineering Technology study program.',
    responsibilities: [
      'Coordinated the management and publication of study program activities and announcements.',
      'Directed the team in delivering consistent information across the program’s official media channels.',
    ],
    achievements: ['Team Leadership', 'Content Coordination', 'Media Management', 'Information Publication'],
    tags: ['Team Leadership', 'Content Coordination', 'Media Management', 'Information Publication'],
  },
  {
    id: 'immersive-fiesta-2025-vice-chair',
    type: 'event',
    position: 'Vice Chairperson — Immersive Fiesta 2025',
    organization: 'Multimedia Engineering Technology, PENS',
    startDate: '2025',
    description:
      'Supported the event chairperson in committee coordination and overall event execution.',
    responsibilities: [
      'Assisted in ensuring event preparations and operational requirements stayed on schedule.',
    ],
    tags: [],
  },
  {
    id: 'cv-new-idea-videographer-editor-intern',
    type: 'internship',
    position: 'Videographer & Video Editor Intern',
    organization: 'CV New Idea Indonesia',
    startDate: 'September 2022',
    endDate: 'March 2023',
    description:
      'Produced video documentation for school activities and various client events.',
    responsibilities: [
      'Produced virtual tours for elementary, junior high, and senior high schools in the Sidoarjo area.',
      'Filmed and edited video coverage for special events across multiple schools.',
      'Independently handled multi-day video documentation and editing for Sarasehan Temu Karya Budhayana Nasional 2022 as both videographer and editor.',
    ],
    achievements: ['Videography', 'Video Editing', 'Visual Storytelling', 'Field Production'],
    tags: ['Videography', 'Video Editing', 'Visual Storytelling', 'Field Production'],
  },
];
