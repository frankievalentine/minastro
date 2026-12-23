import { definePlugin } from "emdash";
import type { PluginDescriptor } from "emdash";

const id = "comment-review";
const version = "1.0.0";

export function commentReview(): PluginDescriptor {
  return {
    id,
    version,
    displayName: "Comment review",
    description: "Holds every visitor comment for review.",
    format: "native",
    entrypoint: "/src/plugins/comment-review.ts",
  };
}

/**
 * EmDash's built-in moderator approves a comment at once when its email address
 * already has an approved comment. The address is never verified, so anyone who
 * types a known one, such as the site owner's, would skip review. This moderator
 * approves only signed-in users, unless the owner has turned moderation off.
 */
export function createPlugin() {
  return definePlugin({
    id,
    version,
    capabilities: ["users:read"],
    hooks: {
      "comment:moderate": {
        exclusive: true,
        handler: async ({ comment, collectionSettings }) => {
          if (collectionSettings.commentsAutoApproveUsers && comment.authorUserId) {
            return { status: "approved", reason: "Signed-in user" };
          }
          if (collectionSettings.commentsModeration === "none") {
            return { status: "approved", reason: "Moderation is off" };
          }
          return { status: "pending", reason: "Held for review" };
        },
      },
    },
  });
}
