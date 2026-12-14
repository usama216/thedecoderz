/** What each role can do — shown on the Team page and in the add-member form. */
export const roleDescriptions = {
  admin: "Everything, including the team",
  editor: "Writes, edits and publishes all posts; manages topics",
  author: "Writes own drafts; an editor publishes them",
} as const;
