// Database Models Index - Sets up all relationships

import User from './User';
import Quiz from './Quiz';
import Question from './Question';
import Answer from './Answer';
import GameSession from './GameSession';
import Participant from './Participant';
import ParticipantAnswer from './ParticipantAnswer';

// User relationships
User.hasMany(Quiz, {
  foreignKey: 'userId',
  as: 'quizzes',
});

User.hasMany(GameSession, {
  foreignKey: 'userId',
  as: 'gameSessions',
});

// Quiz relationships
Quiz.belongsTo(User, {
  foreignKey: 'userId',
  as: 'creator',
});

Quiz.hasMany(Question, {
  foreignKey: 'quizId',
  as: 'questions',
  onDelete: 'CASCADE',
});

Quiz.hasMany(GameSession, {
  foreignKey: 'quizId',
  as: 'gameSessions',
});

// Question relationships
Question.belongsTo(Quiz, {
  foreignKey: 'quizId',
  as: 'quiz',
});

Question.hasMany(Answer, {
  foreignKey: 'questionId',
  as: 'answers',
  onDelete: 'CASCADE',
});

Question.hasMany(ParticipantAnswer, {
  foreignKey: 'questionId',
  as: 'participantAnswers',
});

// Answer relationships
Answer.belongsTo(Question, {
  foreignKey: 'questionId',
  as: 'question',
});

Answer.hasMany(ParticipantAnswer, {
  foreignKey: 'answerId',
  as: 'participantAnswers',
});

// GameSession relationships
GameSession.belongsTo(Quiz, {
  foreignKey: 'quizId',
  as: 'quiz',
});

GameSession.belongsTo(User, {
  foreignKey: 'userId',
  as: 'host',
});

GameSession.hasMany(Participant, {
  foreignKey: 'gameSessionId',
  as: 'participants',
  onDelete: 'CASCADE',
});

// Participant relationships
Participant.belongsTo(GameSession, {
  foreignKey: 'gameSessionId',
  as: 'gameSession',
});

Participant.hasMany(ParticipantAnswer, {
  foreignKey: 'participantId',
  as: 'answers',
  onDelete: 'CASCADE',
});

// ParticipantAnswer relationships
ParticipantAnswer.belongsTo(Participant, {
  foreignKey: 'participantId',
  as: 'participant',
});

ParticipantAnswer.belongsTo(Question, {
  foreignKey: 'questionId',
  as: 'question',
});

ParticipantAnswer.belongsTo(Answer, {
  foreignKey: 'answerId',
  as: 'answer',
});

// Export all models
export {
  User,
  Quiz,
  Question,
  Answer,
  GameSession,
  Participant,
  ParticipantAnswer,
};

// Export as default object
export default {
  User,
  Quiz,
  Question,
  Answer,
  GameSession,
  Participant,
  ParticipantAnswer,
};
