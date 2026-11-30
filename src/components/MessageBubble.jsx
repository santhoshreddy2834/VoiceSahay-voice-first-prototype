import Icon from './Icon.jsx'

function MessageBubble({ message, language, speaking, onSpeak, onFindNearbyCare, onShareTranscript, copy }) {
  const isAssistant = message.role === 'assistant'

  return (
    <article className={`message-row ${isAssistant ? 'message-assistant' : 'message-user'} ${message.emergency ? 'message-emergency' : ''}`}>
      {isAssistant && <span className="message-avatar"><Icon name={message.emergency ? 'info' : 'voice'} size={18} /></span>}
      <div className="message-content">
        <div className="message-meta">
          <strong>{isAssistant ? 'VoiceSahay' : copy.user}</strong>
          {isAssistant && <span>{language.nativeName}</span>}
          {message.emergency && <span className="emergency-label">{copy.urgent}</span>}
        </div>
        <div className="message-bubble">
          <p>{message.text}</p>
          {message.summary && (
            <section className="symptom-summary" aria-label={copy.summaryAria}>
              <h2>{message.summary.labels.summaryTitle}</h2>
              <dl>
                <div><dt>{message.summary.labels.symptoms}</dt><dd>{message.summary.symptoms}</dd></div>
                <div><dt>{message.summary.labels.duration}</dt><dd>{message.summary.duration}</dd></div>
                <div><dt>{message.summary.labels.severity}</dt><dd>{message.summary.severity}</dd></div>
              </dl>
              <div className="summary-concerns">
                <h3>{message.summary.labels.concernsTitle}</h3>
                <ul>
                  {message.summary.concerns.map((concern) => <li key={concern}>{concern}</li>)}
                </ul>
              </div>
              <div className="summary-care">
                <h3>{message.summary.labels.careTitle}</h3>
                <p className={message.summary.urgent ? 'care-urgent' : ''}>
                  {message.summary.urgent
                    ? message.summary.labels.emergencyCare
                    : message.summary.labels.careGeneral}
                </p>
                <div className="care-actions">
                  <button type="button" onClick={onFindNearbyCare}>
                    {message.summary.labels.findHospital}
                  </button>
                  <a href="tel:112"><strong>{message.summary.labels.emergencyNumber} 112</strong></a>
                  <a href="tel:108"><strong>{message.summary.labels.ambulanceNumber} 108</strong></a>
                </div>
              </div>
              <p className="summary-disclaimer">{copy.disclaimerShort}</p>
              <p className="summary-disclaimer">{copy.locationPrivacy}</p>
              <button type="button" className="share-transcript-button" onClick={onShareTranscript}>
                <Icon name="share" size={16} /> {copy.shareTranscript}
              </button>
            </section>
          )}
        </div>
        {isAssistant && (
          <button type="button" className={`speak-button ${speaking ? 'is-speaking' : ''}`} onClick={onSpeak} aria-label={speaking ? copy.speaking : copy.readAloud}>
            <Icon name="speaker" size={17} /> {speaking ? copy.speaking : copy.readAloud}
          </button>
        )}
      </div>
      {!isAssistant && <span className="user-avatar">{copy.user}</span>}
    </article>
  )
}

export default MessageBubble
