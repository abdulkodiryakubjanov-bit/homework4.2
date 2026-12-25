import { useState } from 'react';

function ProfileCard() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="card">
      <div className="avatar">А</div>

      <h2 className="name">Якубжанов Абдулкодир</h2>
      <p className="bio">
        Начинающий фронтенд-разработчик. Изучаю фронтенд, люблю игры и вкусный кофе.
      </p>

      <div className="actions">
        <button
          className={isSubscribed ? 'btn btn-subscribed' : 'btn btn-subscribe'}
          onClick={() => setIsSubscribed(!isSubscribed)}
        >
          {isSubscribed ? 'Вы подписаны ✓' : 'Подписаться'}
        </button>

        <button
          className="btn-like"
          onClick={() => setIsLiked(!isLiked)}
          aria-label="Лайк"
        >
          {isLiked ? '❤️' : '🤍'}
        </button>
      </div>

      <button
        className="btn btn-more"
        onClick={() => setShowMore(!showMore)}
      >
        {showMore ? 'Скрыть' : 'Показать больше'}
      </button>

      {showMore && (
        <div className="extra-info">
          <p><strong>Город:</strong> Бишкек</p>
          <p><strong>Хобби:</strong> Велоспорт, настольные игры, фотография</p>
          <p><strong>Стек:</strong> HTML, CSS, JS, React</p>
        </div>
      )}
    </div>
  );
}

export default ProfileCard;
