import React from 'react';
import { ListGroup } from 'react-bootstrap';
import CommentItem from './CommentItem';

export default function CommentList({
  comments = [],
  currentUserId,
  onUpdate,
  onDelete
}) {
  let prevAuthorId = null;

  return (
    <ListGroup variant="flush">
      {comments.map((comment, idx) => {
        // Aplicamos delay sobre cada CommentItem
        const animationProps = {
          className: 'fade-in-up mb-2',
          style: { animationDelay: `${idx * 80}ms` }
        };

        const element = (
          <CommentItem
            key={comment.id}
            comment={comment}
            previousAuthorId={prevAuthorId}
            currentUserId={currentUserId}
            onUpdate={onUpdate}
            onDelete={onDelete}
            {...animationProps}
          />
        );

        prevAuthorId = comment.authorId;
        return element;
      })}
    </ListGroup>
  );
}
