# SF Pro Fonts Setup

To complete the Apple design system, you need to download the SF Pro fonts from Apple.

## Download Instructions

1. Visit [Apple Developer Fonts](https://developer.apple.com/fonts/)
2. Download the SF Pro font family
3. Extract the fonts and place them in the following structure:

```
public/fonts/
├── sf-pro-display/
│   ├── SF-Pro-Display-Light.woff2
│   ├── SF-Pro-Display-Regular.woff2
│   ├── SF-Pro-Display-Medium.woff2
│   ├── SF-Pro-Display-Semibold.woff2
│   └── SF-Pro-Display-Bold.woff2
└── sf-pro-text/
    ├── SF-Pro-Text-Light.woff2
    ├── SF-Pro-Text-Regular.woff2
    ├── SF-Pro-Text-Medium.woff2
    ├── SF-Pro-Text-Semibold.woff2
    └── SF-Pro-Text-Bold.woff2
```

## Alternative: System Fonts

If you prefer to use system fonts immediately, the CSS already includes fallbacks:
- `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`

This will provide a very similar appearance on Apple devices and good alternatives on other platforms.

## Font Optimization

The fonts are configured with:
- `font-display: swap` for better loading performance
- Proper weight declarations (300, 400, 500, 600, 700)
- WOFF2 format for optimal compression