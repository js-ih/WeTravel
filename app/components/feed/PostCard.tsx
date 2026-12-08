
import { useState } from "react";

import type { FeedPost } from "../../models/feed";
import type { LikeState } from "../../models/like";
import { canOpenLocationOnMap } from "../../services/feedToMapService";
import { FeedToMapButton } from "../location/FeedToMapButton";
import { PostLocation } from "../location/PostLocation";
import { SavePostButton } from "../saves/SavePostButton";
import { CommentSection } from "../social/CommentSection";
import { LikeButton } from "../social/LikeButton";

interface PostCardProps {
  post: FeedPost;
  authorName: string; // resolved by the caller; see services/authorService
  onUnsave?: (postId: string) => void;
  initialLikeState?: LikeState;
  initialSaved?: boolean;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const actionButtonClass =
  "rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium disabled:opacity-50 dark:border-gray-700";

const mapButtonClass =
  "[&>button]:rounded-lg [&>button]:border [&>button]:border-gray-300 [&>button]:px-3 [&>button]:py-2 [&>button]:text-sm [&>button]:font-medium [&>button]:disabled:opacity-50 dark:[&>button]:border-gray-700 [&>p]:mt-1 [&>p]:text-xs [&>p]:text-red-600";

export function PostCard({
  post,
  authorName,
  onUnsave,
  initialLikeState,
  initialSaved,
}: PostCardProps) {
  const [showComments, setShowComments] = useState(false);

  return (
    <article className="rounded-xl border border-gray-200 overflow-hidden bg-white dark:border-gray-800 dark:bg-gray-900">
      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full max-h-80 object-cover"
        />
      )}

      <div className="p-4 space-y-1.5">
        <h2 className="text-lg font-semibold">
          {post.title}
        </h2>

        <PostLocation location={post.location} />

        <p className="text-sm text-gray-700 dark:text-gray-300">
          {post.description}
        </p>

        <p className="text-xs text-gray-400">
          by {authorName} ·{" "}
          <time dateTime={new Date(post.createdAt).toISOString()}>
            {dateFormatter.format(post.createdAt)}
          </time>
        </p>

        <div className="mt-3 border-t border-gray-200 pt-3 dark:border-gray-800">
          <div className="flex flex-wrap items-start gap-2">
            <LikeButton
              postId={post.id}
              initialState={initialLikeState}
            />

            <SavePostButton
              postId={post.id}
              onUnsave={onUnsave}
              initialSaved={initialSaved}
            />

            <button
              type="button"
              onClick={() => setShowComments((open) => !open)}
              aria-expanded={showComments}
              className={actionButtonClass}
            >
              {showComments ? "Hide comments" : "Comments"}
            </button>

            {canOpenLocationOnMap(post.location) && (
              <FeedToMapButton
                location={post.location}
                className={mapButtonClass}
              />
            )}
          </div>

          {showComments && (
            <div className="mt-3">
              <CommentSection postId={post.id} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
