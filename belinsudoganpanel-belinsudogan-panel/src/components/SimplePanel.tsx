import React, { useState, useEffect } from 'react';
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css, cx } from '@emotion/css';

interface Props extends PanelProps<SimpleOptions> {}

export const SimplePanel: React.FC<Props> = ({ options, data, width, height }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);


  const series = data.series;
  let totalDataPoints = 0;
  let values: number[] = [];

  series.forEach((s) => {
    totalDataPoints += s.length;
    s.fields.forEach((field) => {
      if (field.type === 'number') {
        values = [...values, ...field.values.toArray()];
      } else if (field.values.length > 0 && typeof field.values.get(0) === 'number') {
        values = [...values, ...field.values.toArray()];
      }
    });
  });

  const hasData = values.length > 0;
  const maxValue = hasData ? Math.max(...values).toFixed(1) : "0";
  const minValue = hasData ? Math.min(...values).toFixed(1) : "0";
  const avgValue = hasData ? (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1) : "0";


  const isCritical = totalDataPoints < options.thresholdValue;
  
  let backgroundStyle = options.cardBackgroundColor; 

  if (isCritical) {
    backgroundStyle = options.alertColor; 
  } else if (options.useGradient) {

    backgroundStyle = `linear-gradient(135deg, ${options.cardBackgroundColor} 0%, ${options.secondaryColor} 100%)`;
  }


  const handlePanelClick = () => {
    if (options.clickUrl) {
      window.open(options.clickUrl, '_blank'); 
    }
  };

  const styles = getStyles(options, width, height, backgroundStyle, isCritical);

  return (
    <div 
      className={styles.wrapper} 
      onClick={handlePanelClick} 
      title={options.clickUrl ? `Go to: ${options.clickUrl}` : ''}
      style={{ cursor: options.clickUrl ? 'pointer' : 'default' }}
    >
      <div className={styles.card}>
        <h2 className={styles.title}>{options.panelTitle}</h2>
        
        <div className={cx(styles.badge, (options.blinkBadge || isCritical) && styles.blinking)}>
            {isCritical ? '⚠️ KRİTİK' : options.badgeText}
        </div>

        {options.showDate && (
          <div className={styles.clock}>
            ⏰ {time.toLocaleTimeString('tr-TR', { hour12: options.clock12h })}
          </div>
        )}

        <div className={styles.mainStat}>
          <p>Toplam Veri</p>
          <strong>{totalDataPoints}</strong>
        </div>

        {options.showStatistics && (
          <div className={styles.statsGrid}>
            <div className={styles.statBox}><span>MAX</span><b>{maxValue}</b></div>
            <div className={styles.statBox}><span>MIN</span><b>{minValue}</b></div>
            <div className={styles.statBox}><span>AVG</span><b>{avgValue}</b></div>
          </div>
        )}
        
        <small className={styles.footer}>{options.footerText}</small>
      </div>
    </div>
  );
};


const getStyles = (options: SimpleOptions, width: number, height: number, bgStyle: string, isCritical: boolean) => {
  return {
    wrapper: css`
      width: ${width}px;
      height: ${height}px;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
    `,
    card: css`
      background: ${bgStyle}; /* Gradient veya Düz Renk */
      width: 95%;
      height: 95%;
      border-radius: ${options.borderRadius}px;
      border: ${options.borderWidth}px solid ${options.borderColor};
      opacity: ${options.opacity};
      transform: rotate(${options.rotationAngle}deg);
      box-shadow: ${options.showShadow ? '0 10px 30px rgba(0,0,0,0.5)' : 'none'};
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: ${options.textAlign};
      padding: 20px;
      font-family: ${options.fontFamily}, sans-serif;
      font-size: ${options.fontSize}px;
      color: white;
      transition: all 0.5s ease;

      &:hover {
        transform: ${options.enableAnimation ? `scale(1.02) rotate(${options.rotationAngle}deg)` : 'none'};
      }
    `,
    title: css`
      margin: 0;
      font-weight: bold;
      text-align: ${options.textAlign};
      width: 100%;
      text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
    `,
    badge: css`
      background: ${isCritical ? '#fff' : '#ff9800'};
      color: ${isCritical ? '#ff0000' : '#000'};
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 0.6em;
      margin: 10px 0;
      font-weight: bold;
      border: 1px solid rgba(255,255,255,0.3);
    `,
    blinking: css`
      animation: blinker 1s linear infinite;
      @keyframes blinker { 50% { opacity: 0.5; } }
    `,
    clock: css`
      background: rgba(0,0,0,0.2);
      padding: 5px 15px;
      border-radius: 8px;
      font-family: 'Courier New', monospace;
      margin-bottom: 10px;
      font-size: 0.8em;
    `,
    mainStat: css`
      margin: 10px 0;
      text-align: ${options.textAlign};
      p { margin: 0; font-size: 0.6em; opacity: 0.8; }
      strong { font-size: 2.5em; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }
    `,
    statsGrid: css`
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 5px;
      background: rgba(255,255,255,0.1);
      padding: 10px;
      border-radius: 10px;
      width: 90%;
      margin-top: 5px;
    `,
    statBox: css`
      display: flex;
      flex-direction: column;
      align-items: center;
      span { font-size: 0.4em; color: #ffeb3b; }
      b { font-size: 0.8em; }
    `,
    footer: css`
      margin-top: auto;
      font-size: 0.5em;
      opacity: 0.5;
    `
  };
};