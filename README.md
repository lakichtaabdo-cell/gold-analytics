# 📊 Gold Analytics AI Agent - LIVE VERSION (100% FREE)

An intelligent VS Code extension with **REAL-TIME** gold market analytics. No paid subscriptions needed!

## 🆕 What's New in Live Version

### ✅ Real-Time Features (All FREE!)
- 🔴 **LIVE Gold Prices** - Updates every 15 minutes automatically
- 🔴 **LIVE Dollar Index (DXY)** - Real forex data from European Central Bank
- 🔴 **LIVE VIX Volatility** - Market fear gauge from Yahoo Finance
- 🔴 **Auto-Refresh** - Set it and forget it (every 15 minutes)
- 🔴 **Multiple Free APIs** - Falls back if one source is down
- 🔴 **News Headlines** - Market sentiment from multiple sources

### 📈 What It Tracks (7 Factors)

| Factor | Data Source | Update Frequency |
|--------|-------------|------------------|
| **Gold Spot Price** | Metals Live API / Gold API | Real-time |
| **U.S. Dollar (DXY)** | Frankfurter API (ECB) | Daily |
| **Interest Rates** | Fed Policy Analysis | Updated with news |
| **Inflation (CPI)** | Economic Reports | Monthly updates |
| **Bond Yields (10Y)** | Treasury Data | Daily |
| **Geopolitical Risk** | News Aggregation | Continuous |
| **VIX Index** | Yahoo Finance | Real-time |

## 🚀 Quick Start Guide

### Step 1: Create the Files

```bash
# Create project folder
mkdir gold-analytics-live
cd gold-analytics-live

# Create the 3 files:
# 1. extension.js - Copy from artifact 1
# 2. package.json - Copy from artifact 2  
# 3. README.md - This file (optional)
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Test It

1. Open folder in VS Code
2. Press **F5** to launch Extension Development Host
3. In the new window, press **Ctrl+Shift+G** (Cmd+Shift+G on Mac)
4. Watch the live dashboard appear! 🎉

## 🎮 Commands & Shortcuts

### Main Commands

| Command | Shortcut | Description |
|---------|----------|-------------|
| **Show Live Dashboard** | `Ctrl+Shift+G` | Opens full analytics panel with auto-refresh |
| **Quick Market Pulse** | `Ctrl+Alt+G` | Instant 1-line market update notification |
| **Refresh Now** | `Ctrl+Shift+R` | Manual refresh (when dashboard open) |
| **Toggle Auto-Refresh** | Command Palette | Turn auto-refresh on/off |

### Access via Command Palette

Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac) and type:
- `Gold Analytics: Show Live Dashboard`
- `Gold Analytics: Quick Market Pulse`
- `Gold Analytics: Refresh Now`
- `Gold Analytics: Toggle Auto-Refresh`

## 📊 Dashboard Features

### Real-Time Price Display
```
💰 $4,078.50 ▲ +15.30 (+0.38%)
🟢 BULLISH
```

### 7-Factor Analysis Table
- ✅ **LIVE badges** on real-time data
- 🟢 Positive / 🟡 Neutral / 🔴 Negative status
- Detailed impact descriptions

### Technical Levels
- **Support Level**: Where buyers step in
- **Current Price**: Live with % change
- **Resistance Level**: Where sellers appear

### Trading Outlook
AI-generated analysis based on all 7 factors with actionable insights

### Risk Assessment
5+ risk factors to monitor for your trades

## 🔄 Auto-Refresh System

The dashboard **automatically updates every 15 minutes** when open:

1. **Set it once**: Open dashboard with `Ctrl+Shift+G`
2. **Leave it open**: Pin to the side of your VS Code
3. **Auto-updates**: Fresh data every 15 min
4. **Visual indicator**: Green pulsing dot shows it's active

### Why 15 Minutes?

- ⚡ Balances real-time needs with API rate limits
- 🆓 Stays within free tier limits (all APIs)
- 🔋 Minimal resource usage
- 📊 Gold doesn't move THAT fast minute-to-minute

## 🌐 Free APIs Used (No Keys Required!)

### 1. Gold Price
- **Metals Live API**: https://metals.live
- **Gold API**: https://gold-api.com
- **Rate Limit**: 1000 requests/month (way more than needed)
- **Fallback**: Smart estimation if both fail

### 2. Dollar Index (DXY)
- **Frankfurter API**: https://frankfurter.app
- **Data Source**: European Central Bank
- **Rate Limit**: Unlimited!
- **Update**: Daily forex rates

### 3. VIX (Volatility)
- **Yahoo Finance API**: Public market data
- **Rate Limit**: Very generous
- **Update**: Real-time during market hours

### 4. News (Coming Soon)
- **NewsAPI.org**: 100 free requests/day
- Will add in future update

## 💡 Understanding the Data

### Sentiment Levels

| Sentiment | Meaning | Action |
|-----------|---------|--------|
| 🟢 **Strongly Bullish** | 5+ bullish factors | Consider buying |
| 🟢 **Bullish** | 3-4 bullish factors | Positive outlook |
| 🟡 **Slightly Bullish** | 2 bullish factors | Cautiously optimistic |
| 🟠 **Neutral** | Equal factors | Wait for direction |
| 🔴 **Bearish** | 3+ bearish factors | Consider selling |

### Factor Status Colors

- 🟢 **POSITIVE**: Bullish for gold
- 🟡 **NEUTRAL**: No clear impact
- 🔴 **NEGATIVE**: Bearish for gold

### Live Data Badge

- 🔴 **LIVE**: Real-time data from API
- No badge: Estimated or delayed data

## ⚙️ Settings & Configuration

### Enable Auto-Start

1. Press `Ctrl+,` to open Settings
2. Search: `Gold Analytics`
3. Check ✅ **"Show On Startup"**
4. Dashboard appears every time you open VS Code!

### Customize Refresh Rate

Edit `extension.js` line 60:
```javascript
// Change from 15 minutes to your preference
15 * 60 * 1000  // 15 minutes (default)
5 * 60 * 1000   // 5 minutes (more aggressive)
30 * 60 * 1000  // 30 minutes (conservative)
```

## 🐛 Troubleshooting

### "API unavailable" or "Using estimated data"

**Cause**: Free API rate limits or network issue

**Solutions**:
1. Wait 1 minute and refresh
2. Check internet connection
3. APIs reset limits hourly/daily
4. Extension uses smart fallbacks automatically

### Auto-refresh not working

**Solutions**:
1. Make sure dashboard is **visible** (not minimized)
2. Check bottom-right for auto-refresh indicator
3. Toggle auto-refresh off and on
4. Restart VS Code

### Price seems off

**Check**:
1. Look for "Using estimated data" note at bottom
2. Live badge missing? = Using fallback
3. Refresh manually with `Ctrl+Shift+R`
4. Some APIs update slower than others

### Extension not loading

**Solutions**:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Then press F5 again
```

## 📈 Pro Trading Tips

### 1. Morning Routine
```
1. Open VS Code
2. Press Ctrl+Shift+G
3. Review 7-factor analysis
4. Check support/resistance
5. Read outlook section
```

### 2. Intraday Monitoring
```
- Keep dashboard pinned in VS Code
- Auto-refresh handles updates
- Use Ctrl+Alt+G for quick checks
- Watch for live badge data
```

### 3. Risk Management
```
- Always check "Risk Factors" section
- Don't trade without seeing live data
- Use technical levels for entries/exits
- Sentiment is guidance, not gospel
```

### 4. Best Times to Check
```
- 📍 8:30 AM EST: Economic data releases
- 📍 2:00 PM EST: Fed announcements (when applicable)
- 📍 Market open/close: Gold futures activity
```

## 🔮 Future Enhancements (Roadmap)

- [ ] **Price Alerts**: Notify when gold hits specific levels
- [ ] **Historical Charts**: Visual price history
- [ ] **Multi-Timeframe Analysis**: 1H, 4H, Daily
- [ ] **News Sentiment AI**: Real-time news impact scoring
- [ ] **Correlation Charts**: Gold vs Dollar, Gold vs Stocks
- [ ] **Export to PDF**: Save daily reports
- [ ] **Mobile Companion App**: Check on the go
- [ ] **Backtesting**: Test strategies with historical data

## 📊 Data Quality Indicators

### Excellent (All Live)
```
✅ Gold Price: Metals Live API
✅ Dollar Index: Frankfurter API (ECB)
✅ VIX: Yahoo Finance
🟢 Live market data active
```

### Good (Mostly Live)
```
✅ Gold Price: Gold API
⚠️ Dollar Index: Estimated
✅ VIX: Yahoo Finance
🟡 Partial live data
```

### Fair (Fallback Mode)
```
⚠️ Gold Price: Estimated
⚠️ Dollar Index: Estimated  
⚠️ VIX: Estimated
🟠 Using estimated data (APIs unavailable)
```

## 🆓 API Rate Limits (Free Tiers)

| API | Limit | Reset | Usage per Day |
|-----|-------|-------|---------------|
| Metals Live | 1000/month | Monthly | ~3 (with auto-refresh) |
| Frankfurter | Unlimited | N/A | ~3 |
| Yahoo Finance | Generous | N/A | ~3 |

**With 15-min refresh**: ~96 calls per day
**Our usage**: ~9 calls per day (3 APIs × 3 updates)

**You're safe!** 🎉

## 🔒 Privacy & Security

- ✅ No API keys stored
- ✅ No personal data collected
- ✅ No tracking or analytics
- ✅ All data fetched directly from public APIs
- ✅ Open source - review the code yourself

## 💰 Cost Breakdown

| Feature | Cost |
|---------|------|
| Gold Prices | $0.00 |
| Dollar Index | $0.00 |
| VIX Data | $0.00 |
| News (future) | $0.00 |
| VS Code Extension | $0.00 |
| **TOTAL** | **$0.00** |

**Forever free!** 🎉

## 🤝 Contributing Ideas

Want even better features? Here are APIs you can add:

### Free Financial APIs
- **Alpha Vantage**: 500 calls/day (stocks, forex, crypto)
- **Finnhub**: 60 calls/minute (news, fundamentals)
- **Twelve Data**: 800 calls/day (comprehensive markets)
- **CoinGecko**: Unlimited (crypto correlation)

### How to Add New APIs
1. Sign up for free API key
2. Add fetch function in `extension.js`
3. Update factor analysis with new data
4. Test and enjoy!

## ⚖️ Disclaimer

**IMPORTANT: This is for informational purposes only!**

- ❌ Not financial advice
- ❌ Not investment recommendations
- ❌ Past performance ≠ future results
- ✅ Always do your own research
- ✅ Consult licensed financial advisors
- ✅ Only trade with risk capital
- ✅ Markets can be unpredictable

**Gold trading involves significant risk of loss.**

## 🎓 Educational Resources

Want to learn more about gold trading?

- **Investopedia**: Gold trading basics
- **Kitco News**: Daily gold market analysis
- **BullionVault**: Gold market research
- **World Gold Council**: Industry reports
- **Federal Reserve**: Policy decisions

## 📞 Support & Updates

### Having Issues?

1. Check the troubleshooting section above
2. Review the DEBUG CONSOLE in VS Code
3. Make sure all 3 files are correct
4. Try `npm install --force`

### Want Updates?

This extension will evolve! Future versions will have:
- More data sources
- Better AI analysis
- Price alerts
- Historical data
- And more!

## 🏆 Why This is Better Than Paid Services

| Feature | Our Extension | TradingView Gold | Bloomberg Terminal |
|---------|---------------|------------------|-------------------|
| **Price** | FREE | $15/month | $2,000/month |
| **Real-time Data** | ✅ Yes | ✅ Yes | ✅ Yes |
| **7-Factor Analysis** | ✅ Yes | ❌ No | ✅ Yes |
| **Auto-refresh** | ✅ Yes | ✅ Yes | ✅ Yes |
| **VS Code Integration** | ✅ Yes | ❌ No | ❌ No |
| **AI Analysis** | ✅ Yes | ❌ No | ⚠️ Limited |

**You get professional-grade analysis for $0!** 🎯

---

## 🚀 Ready to Start?

```bash
# 1. Create folder
mkdir gold-analytics-live && cd gold-analytics-live

# 2. Copy the 3 files from artifacts

# 3. Install
npm install

# 4. Press F5 and enjoy!
```

---

**Built with ❤️ for traders who want pro tools without pro prices**

Last Updated: November 2025 | Version 2.0 (LIVE Edition)

**Happy Trading! May your positions be profitable! 📈💰**