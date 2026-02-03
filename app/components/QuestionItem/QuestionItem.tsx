import React from 'react';
import './QuestionItem.css';

interface QuestionItemProps {
  pregunta: string;
}

const QuestionItem: React.FC<QuestionItemProps> = ({ pregunta }) => {
  return (
    <div className="question-item">
      <p>{pregunta}</p>
    </div>
  );
};

export default QuestionItem;
