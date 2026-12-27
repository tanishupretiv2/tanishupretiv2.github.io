const STOCK_PRICE_PREDICTION_STUDY = {
  description: 'Forecasting stock closing prices with gradient-boosted trees and technical indicators.',
  context: 'Machine learning · Time-series forecasting',
  intro: 'Stock prices do not move in a straight line, and a single closing price tells you very little about recent momentum or volatility. I wanted to see how much historical price behavior an XGBoost model could capture using features derived from the market data. The result was a Python forecasting pipeline that turns a stock ticker into a 7-day and 30-day closing-price projection.',
  technologies: ['Python', 'XGBoost', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'yfinance'],
  skills: ['Time-series forecasting', 'Feature engineering', 'Gradient boosting', 'Regression', 'Financial data processing', 'Model evaluation', 'Data visualization'],
  hideLeadImage: false,
  fullWidthLead: true,
  images: [
    {
      src: 'assets/projects/stock-price-prediction/thumbnail.png', width: 1186, height: 593,
      alt: 'Original META closing price chart with historical closes, moving averages, Bollinger Bands and projected closes',
      caption: 'The actual output of my META notebook. Historical closing prices are blue, the recursive forecast is red, and the other curves show engineered technical indicators.',
    },
    {
      src: 'assets/projects/stock-price-prediction/relative-strength-index.png', width: 1186, height: 583,
      alt: 'Original relative strength index plot with reference thresholds at 30 and 70',
      caption: 'RSI from the same historical META run, capturing recent upward and downward price momentum.',
    },
    {
      src: 'assets/projects/stock-price-prediction/macd.png', width: 1186, height: 621,
      alt: 'Original MACD and signal line plot of the historical META prices',
      caption: 'MACD and its signal line from the original notebook output.',
    },
    {
      src: 'assets/projects/stock-price-prediction/forecast-output.png', width: 382, height: 670,
      alt: 'Original notebook output of seven-day and thirty-day recursive META price predictions',
      caption: 'The recorded forecast output from January 2025, not a live forecast. The displayed error values are calculated on the training data.',
    },
  ],
  sections: [
    {
      heading: 'My contributions',
      paragraphs: [
        'I put together the pipeline for fetching historical prices, calculating technical indicators and training an XGBoost regression model. I designed a recursive forecasting loop that feeds each predicted price into the inputs for the next step, and visualized the results alongside the original stock history.',
        'I also added a PDF reporting function that can process a list of tickers and produce separate forecast values and indicator charts for each stock.',
      ],
    },
    {
      heading: 'Turning price history into model inputs',
      paragraphs: [
        'Rather than supplying only the latest closing price, I engineered 12 features: two exponential moving averages, two Bollinger Band bounds, MACD and its signal line, RSI, and five lagged closing prices. The indicators represent different aspects of historical momentum and volatility. I shifted the target one observation ahead to train a next-close regression model.',
      ],
      image: 1,
      fullWidth: true,
    },
    {
      heading: 'Forecasting one step at a time',
      paragraphs: [
        'The model uses 200 boosted trees with a maximum depth of seven and a learning rate of 0.05. Once it predicts the next close, the forecasting loop updates the lagged closes, moving averages, MACD and Bollinger Band estimates before making another prediction. This produces both a seven-step and a 30-step projection from the same model.',
        'I kept part of the future feature state fixed during recursive prediction, because the actual future observations were not available. The output is therefore a projection from the latest observed state rather than a guaranteed market trajectory.',
      ],
      image: 2,
      fullWidth: true,
    },
    {
      heading: 'Results',
      sequence: {
        label: 'Forecast setup',
        values: [
          ['Historical records', '10,000+'],
          ['Forecast horizons', '7 and 30 days'],
          ['Engineered features', '12'],
        ],
      },
      paragraphs: [
        'The saved META run requested historical data from January 2021 to January 2025. It produced 30 projected closing prices and used the first seven as a shorter forecast. On the training data, MAE was 1.04 and RMSE was 1.30.',
        'To measure accuracy on unseen prices, I would need to hold out a later time period and compare the forecasts with a simple last-close baseline.',
      ],
      image: 3,
    },
    {
      heading: 'What I learned',
      paragraphs: [
        'Each predicted close becomes part of the history used for later predictions. An error on the first day can carry through the rest of the forecast.',
        'I would evaluate the seven-day and 30-day projections separately. A good fit to the historical series tells me little about how errors accumulate over either horizon.',
      ],
    },
  ],
  links: [
    {
      name: 'View the notebook on GitHub',
      github: true,
      href: 'https://github.com/tanishupretiv2/Stock-Closing-Price-Prediction',
      description: 'Explore the original Jupyter notebook, feature calculations, recursive forecast and reporting code.',
    },
  ],
};
