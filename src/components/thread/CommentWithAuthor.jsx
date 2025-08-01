import React from 'react';
import { Spinner } from 'react-bootstrap';
import { useGetUserById } from '../../shared/hooks/useGetUserById';
import CommentItem from './CommentItem';

export default function CommentWithAuthor({
  comment,
  previousAuthorId,
  currentUserId,
  onUpdate,
  onDelete
}) {
  const { user, isLoading } = useGetUserById(comment.authorId);

  if (isLoading || !user) {
    return (
      <div className="comment-spinner">
        <Spinner animation="border" size="sm" />
      </div>
    );
  }

  // enriquecemos comment con datos del autor
  const enriched = {
    ...comment,
    authorName: user.name,
    authorSurname: user.surname,
    authorProfilePicture: user.profilePicture
  };

  return (
    <CommentItem
      comment={enriched}
      previousAuthorId={previousAuthorId}
      currentUserId={currentUserId}
      onUpdate={onUpdate}
      onDelete={onDelete}
    />
  );
}
