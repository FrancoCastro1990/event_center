import { gql } from '@apollo/client';

/**
 * GraphQL Query: Get Event By ID
 * Fetches complete event details including organizer, attendees, and description
 */
export const GET_EVENT_BY_ID = gql`
  query GetEventById($id: String!) {
    event(id: $id) {
      id
      name
      description
      date
      startTime
      endTime
      location
      venue
      category
      attendeeCount
      maxAttendees
      price
      imageUrl
      organizer
      tags
    }
  }
`;
