import React, { useState } from 'react';

const DecisionFrameworks = ({ onFrameworkSelect }) => {
  const [selectedFramework, setSelectedFramework] = useState(null);

  const frameworks = [
    {
      id: 'swot',
      name: 'SWOT Analysis',
      description: 'Strengths, Weaknesses, Opportunities, Threats',
      icon: '📊',
      questions: [
        'What are your strengths in this situation?',
        'What are your weaknesses or limitations?',
        'What opportunities does this decision present?',
        'What threats or risks should you consider?'
      ]
    },
    {
      id: 'pros-cons',
      name: 'Pros & Cons',
      description: 'Systematic evaluation of advantages and disadvantages',
      icon: '⚖️',
      questions: [
        'What are the benefits of each option?',
        'What are the drawbacks of each option?',
        'How do the pros and cons balance out?',
        'Which factors are most important to you?'
      ]
    },
    {
      id: 'decision-tree',
      name: 'Decision Tree',
      description: 'Map out possible outcomes and their probabilities',
      icon: '🌳',
      questions: [
        'What are all possible outcomes?',
        'What is the probability of each outcome?',
        'What is the value of each outcome?',
        'What is the expected value of each option?'
      ]
    },
    {
      id: 'cost-benefit',
      name: 'Cost-Benefit Analysis',
      description: 'Quantify costs and benefits of each option',
      icon: '💰',
      questions: [
        'What are the financial costs of each option?',
        'What are the time costs?',
        'What are the opportunity costs?',
        'What are the non-monetary benefits?'
      ]
    },
    {
      id: 'values-alignment',
      name: 'Values Alignment',
      description: 'Check alignment with your core values and goals',
      icon: '🎯',
      questions: [
        'What are your core values?',
        'Which option best aligns with your values?',
        'How does this decision support your long-term goals?',
        'What would your future self think?'
      ]
    },
    {
      id: 'stakeholder-analysis',
      name: 'Stakeholder Analysis',
      description: 'Consider impact on all affected parties',
      icon: '👥',
      questions: [
        'Who will be affected by this decision?',
        'How will each stakeholder be impacted?',
        'What are their concerns or interests?',
        'How can you address their needs?'
      ]
    }
  ];

  const handleFrameworkClick = (framework) => {
    setSelectedFramework(framework);
    onFrameworkSelect(framework);
  };

  return (
    <div className="decision-frameworks">
      <h3>🧠 Decision Frameworks</h3>
      <p className="frameworks-intro">
        Choose a framework to structure your decision-making process:
      </p>
      
      <div className="frameworks-grid">
        {frameworks.map((framework) => (
          <div
            key={framework.id}
            className={`framework-card ${selectedFramework?.id === framework.id ? 'selected' : ''}`}
            onClick={() => handleFrameworkClick(framework)}
          >
            <div className="framework-icon">{framework.icon}</div>
            <div className="framework-content">
              <h4>{framework.name}</h4>
              <p>{framework.description}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedFramework && (
        <div className="framework-details">
          <h4>Key Questions for {selectedFramework.name}:</h4>
          <ul>
            {selectedFramework.questions.map((question, index) => (
              <li key={index}>{question}</li>
            ))}
          </ul>
          <button 
            className="use-framework-btn"
            onClick={() => onFrameworkSelect(selectedFramework)}
          >
            Use This Framework
          </button>
        </div>
      )}
    </div>
  );
};

export default DecisionFrameworks;
