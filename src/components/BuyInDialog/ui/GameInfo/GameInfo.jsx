import React from 'react';
import chipIcon from '../../../../assets/icon-chip.svg';
import chipGoldIcon from '../../../../assets/icon-chip-gold.svg';
import InfoRow from '../../../InfoRow/InfoRow';
import './GameInfo.scss';

const GameInfo = () => {
  return (
    <div className="game-info">
      <InfoRow
        icon={chipIcon}
        label="Game type:"
        value="NL Hold’em  2/4"
      />
      <InfoRow
        icon={chipGoldIcon}
        label="Available balance:"
        value=""
      />
    </div>
  );
};

export default GameInfo;


