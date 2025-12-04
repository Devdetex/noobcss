// Utility function to copy CSS code to clipboard
function copyCss(elementId) {
    const codeElement = document.getElementById(elementId);
    const code = codeElement.textContent;
    
    navigator.clipboard.writeText(code).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// ====== GRADIENT GENERATOR ======
function updateGradient() {
    const type = document.getElementById('gradientType').value;
    const angle = document.getElementById('gradientAngle').value;
    const color1 = document.getElementById('gradientColor1').value;
    const color2 = document.getElementById('gradientColor2').value;
    
    document.getElementById('gradientAngleValue').textContent = angle + '°';
    
    const preview = document.getElementById('gradientPreview');
    let gradient;
    
    if (type === 'linear') {
        gradient = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
    } else if (type === 'radial') {
        gradient = `radial-gradient(circle, ${color1}, ${color2})`;
    } else if (type === 'conic') {
        gradient = `conic-gradient(from ${angle}deg, ${color1}, ${color2})`;
    }
    
    preview.style.background = gradient;
    
    const code = `background: ${gradient};`;
    document.getElementById('gradientCode').textContent = code;
}

function resetGradient() {
    document.getElementById('gradientType').value = 'linear';
    document.getElementById('gradientAngle').value = 90;
    document.getElementById('gradientColor1').value = '#667eea';
    document.getElementById('gradientColor2').value = '#764ba2';
    updateGradient();
}

// ====== SHADOW GENERATOR ======
function updateShadow() {
    const x = document.getElementById('shadowX').value;
    const y = document.getElementById('shadowY').value;
    const blur = document.getElementById('shadowBlur').value;
    const spread = document.getElementById('shadowSpread').value;
    const color = document.getElementById('shadowColor').value;
    const opacity = document.getElementById('shadowOpacity').value / 100;
    
    document.getElementById('shadowXValue').textContent = x + 'px';
    document.getElementById('shadowYValue').textContent = y + 'px';
    document.getElementById('shadowBlurValue').textContent = blur + 'px';
    document.getElementById('shadowSpreadValue').textContent = spread + 'px';
    document.getElementById('shadowOpacityValue').textContent = opacity.toFixed(2);
    
    const preview = document.getElementById('shadowPreview');
    const rgbaColor = hexToRgba(color, opacity);
    const shadow = `${x}px ${y}px ${blur}px ${spread}px ${rgbaColor}`;
    
    preview.style.boxShadow = shadow;
    
    const code = `box-shadow: ${shadow};`;
    document.getElementById('shadowCode').textContent = code;
}

function resetShadow() {
    document.getElementById('shadowX').value = 10;
    document.getElementById('shadowY').value = 10;
    document.getElementById('shadowBlur').value = 20;
    document.getElementById('shadowSpread').value = 0;
    document.getElementById('shadowColor').value = '#000000';
    document.getElementById('shadowOpacity').value = 30;
    updateShadow();
}

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ====== FLEXBOX GENERATOR ======
function updateFlexbox() {
    const direction = document.getElementById('flexDirection').value;
    const justify = document.getElementById('justifyContent').value;
    const align = document.getElementById('alignItems').value;
    const wrap = document.getElementById('flexWrap').value;
    const gap = document.getElementById('flexGap').value;
    
    document.getElementById('flexGapValue').textContent = gap + 'px';
    
    const preview = document.getElementById('flexboxPreview');
    preview.style.display = 'flex';
    preview.style.flexDirection = direction;
    preview.style.justifyContent = justify;
    preview.style.alignItems = align;
    preview.style.flexWrap = wrap;
    preview.style.gap = gap + 'px';
    
    const code = `.container {
  display: flex;
  flex-direction: ${direction};
  justify-content: ${justify};
  align-items: ${align};
  flex-wrap: ${wrap};
  gap: ${gap}px;
}`;
    document.getElementById('flexboxCode').textContent = code;
}

function resetFlexbox() {
    document.getElementById('flexDirection').value = 'row';
    document.getElementById('justifyContent').value = 'flex-start';
    document.getElementById('alignItems').value = 'stretch';
    document.getElementById('flexWrap').value = 'nowrap';
    document.getElementById('flexGap').value = 10;
    updateFlexbox();
}

// ====== ANIMATED TEXT GENERATOR ======
function updateAnimatedText() {
    const type = document.getElementById('animationType').value;
    const duration = document.getElementById('animationDuration').value;
    const color = document.getElementById('textColor').value;
    const text = document.getElementById('animatedTextInput').value;
    
    document.getElementById('animationDurationValue').textContent = duration + 's';
    
    const preview = document.getElementById('animatedTextPreview');
    preview.textContent = text;
    preview.style.color = color;
    preview.style.setProperty('--duration', duration + 's');
    
    // Remove all animation classes
    preview.className = 'animated-text';
    
    // Add new animation class
    void preview.offsetWidth; // Trigger reflow
    preview.classList.add('animation-' + type);
    
    let keyframes = '';
    if (type === 'fade') {
        keyframes = `@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}`;
    } else if (type === 'slide') {
        keyframes = `@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}`;
    } else if (type === 'bounce') {
        keyframes = `@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}`;
    } else if (type === 'glow') {
        keyframes = `@keyframes glow {
  0%, 100% { text-shadow: 0 0 5px currentColor; }
  50% { text-shadow: 0 0 20px currentColor; }
}`;
    } else if (type === 'typewriter') {
        keyframes = `@keyframes typewriter {
  from { width: 0; }
  to { width: 100%; }
}`;
    }
    
    const animName = type === 'fade' ? 'fadeIn' : type === 'slide' ? 'slideIn' : type;
    const extraStyle = type === 'typewriter' ? '\n  overflow: hidden;\n  white-space: nowrap;' : '';
    
    const code = `.animated-text {
  color: ${color};
  animation: ${animName} ${duration}s ease-in-out infinite;${extraStyle}
}

${keyframes}`;
    document.getElementById('animatedTextCode').textContent = code;
}

function resetAnimatedText() {
    document.getElementById('animationType').value = 'fade';
    document.getElementById('animationDuration').value = 2;
    document.getElementById('textColor').value = '#667eea';
    document.getElementById('animatedTextInput').value = 'Animated Text';
    updateAnimatedText();
}

// ====== BORDER RADIUS GENERATOR ======
function updateBorderRadius() {
    const topLeft = document.getElementById('radiusTopLeft').value;
    const topRight = document.getElementById('radiusTopRight').value;
    const bottomRight = document.getElementById('radiusBottomRight').value;
    const bottomLeft = document.getElementById('radiusBottomLeft').value;
    const bgColor = document.getElementById('radiusBgColor').value;
    
    document.getElementById('radiusTopLeftValue').textContent = topLeft + 'px';
    document.getElementById('radiusTopRightValue').textContent = topRight + 'px';
    document.getElementById('radiusBottomRightValue').textContent = bottomRight + 'px';
    document.getElementById('radiusBottomLeftValue').textContent = bottomLeft + 'px';
    
    const preview = document.getElementById('borderRadiusPreview');
    preview.style.borderRadius = `${topLeft}px ${topRight}px ${bottomRight}px ${bottomLeft}px`;
    preview.style.background = bgColor;
    
    const code = `border-radius: ${topLeft}px ${topRight}px ${bottomRight}px ${bottomLeft}px;
background: ${bgColor};`;
    document.getElementById('borderRadiusCode').textContent = code;
}

function resetBorderRadius() {
    document.getElementById('radiusTopLeft').value = 20;
    document.getElementById('radiusTopRight').value = 20;
    document.getElementById('radiusBottomRight').value = 20;
    document.getElementById('radiusBottomLeft').value = 20;
    document.getElementById('radiusBgColor').value = '#667eea';
    updateBorderRadius();
}

// ====== BACKGROUND PATTERN GENERATOR ======
function updateBackground() {
    const type = document.getElementById('patternType').value;
    const size = document.getElementById('patternSize').value;
    const color = document.getElementById('patternColor').value;
    const bgColor = document.getElementById('patternBgColor').value;
    
    document.getElementById('patternSizeValue').textContent = size + 'px';
    
    const preview = document.getElementById('backgroundPreview');
    let pattern;
    
    if (type === 'dots') {
        pattern = `radial-gradient(circle, ${color} 2px, transparent 2px)`;
        preview.style.backgroundImage = pattern;
        preview.style.backgroundSize = `${size}px ${size}px`;
        preview.style.backgroundColor = bgColor;
    } else if (type === 'grid') {
        pattern = `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`;
        preview.style.backgroundImage = pattern;
        preview.style.backgroundSize = `${size}px ${size}px`;
        preview.style.backgroundColor = bgColor;
    } else if (type === 'stripes') {
        pattern = `repeating-linear-gradient(45deg, ${color}, ${color} 10px, transparent 10px, transparent ${size}px)`;
        preview.style.backgroundImage = pattern;
        preview.style.backgroundColor = bgColor;
        preview.style.backgroundSize = 'auto';
    } else if (type === 'zigzag') {
        pattern = `linear-gradient(135deg, ${color} 25%, transparent 25%), linear-gradient(225deg, ${color} 25%, transparent 25%)`;
        preview.style.backgroundImage = pattern;
        preview.style.backgroundSize = `${size}px ${size}px`;
        preview.style.backgroundColor = bgColor;
    }
    
    let code = `.pattern {
  background-color: ${bgColor};
  background-image: ${pattern};
  background-size: ${size}px ${size}px;
}`;
    
    document.getElementById('backgroundCode').textContent = code;
}

function resetBackground() {
    document.getElementById('patternType').value = 'dots';
    document.getElementById('patternSize').value = 20;
    document.getElementById('patternColor').value = '#667eea';
    document.getElementById('patternBgColor').value = '#ffffff';
    updateBackground();
}

// ====== GLASSMORPHISM GENERATOR ======
function updateGlassmorphism() {
    const blur = document.getElementById('glassBlur').value;
    const opacity = document.getElementById('glassOpacity').value / 100;
    const borderOpacity = document.getElementById('glassBorderOpacity').value / 100;
    const color = document.getElementById('glassColor').value;
    const radius = document.getElementById('glassRadius').value;
    
    document.getElementById('glassBlurValue').textContent = blur + 'px';
    document.getElementById('glassOpacityValue').textContent = opacity.toFixed(2);
    document.getElementById('glassBorderOpacityValue').textContent = borderOpacity.toFixed(2);
    document.getElementById('glassRadiusValue').textContent = radius + 'px';
    
    const preview = document.getElementById('glassElement');
    const bgColor = hexToRgba(color, opacity);
    const borderColor = hexToRgba(color, borderOpacity);
    
    preview.style.background = bgColor;
    preview.style.backdropFilter = `blur(${blur}px)`;
    preview.style.webkitBackdropFilter = `blur(${blur}px)`;
    preview.style.borderRadius = radius + 'px';
    preview.style.border = `1px solid ${borderColor}`;
    
    const code = `.glass {
  background: ${bgColor};
  backdrop-filter: blur(${blur}px);
  -webkit-backdrop-filter: blur(${blur}px);
  border-radius: ${radius}px;
  border: 1px solid ${borderColor};
}`;
    document.getElementById('glassmorphismCode').textContent = code;
}

function resetGlassmorphism() {
    document.getElementById('glassBlur').value = 10;
    document.getElementById('glassOpacity').value = 20;
    document.getElementById('glassBorderOpacity').value = 30;
    document.getElementById('glassColor').value = '#ffffff';
    document.getElementById('glassRadius').value = 16;
    updateGlassmorphism();
}

// ====== EVENT LISTENERS ======
document.addEventListener('DOMContentLoaded', function() {
    // Gradient Generator
    if (document.getElementById('gradientType')) {
        document.getElementById('gradientType').addEventListener('change', updateGradient);
        document.getElementById('gradientAngle').addEventListener('input', updateGradient);
        document.getElementById('gradientColor1').addEventListener('input', updateGradient);
        document.getElementById('gradientColor2').addEventListener('input', updateGradient);
        updateGradient();
    }
    
    // Shadow Generator
    if (document.getElementById('shadowX')) {
        document.getElementById('shadowX').addEventListener('input', updateShadow);
        document.getElementById('shadowY').addEventListener('input', updateShadow);
        document.getElementById('shadowBlur').addEventListener('input', updateShadow);
        document.getElementById('shadowSpread').addEventListener('input', updateShadow);
        document.getElementById('shadowColor').addEventListener('input', updateShadow);
        document.getElementById('shadowOpacity').addEventListener('input', updateShadow);
        updateShadow();
    }
    
    // Flexbox Generator
    if (document.getElementById('flexDirection')) {
        document.getElementById('flexDirection').addEventListener('change', updateFlexbox);
        document.getElementById('justifyContent').addEventListener('change', updateFlexbox);
        document.getElementById('alignItems').addEventListener('change', updateFlexbox);
        document.getElementById('flexWrap').addEventListener('change', updateFlexbox);
        document.getElementById('flexGap').addEventListener('input', updateFlexbox);
        updateFlexbox();
    }
    
    // Animated Text Generator
    if (document.getElementById('animationType')) {
        document.getElementById('animationType').addEventListener('change', updateAnimatedText);
        document.getElementById('animationDuration').addEventListener('input', updateAnimatedText);
        document.getElementById('textColor').addEventListener('input', updateAnimatedText);
        document.getElementById('animatedTextInput').addEventListener('input', updateAnimatedText);
        updateAnimatedText();
    }
    
    // Border Radius Generator
    if (document.getElementById('radiusTopLeft')) {
        document.getElementById('radiusTopLeft').addEventListener('input', updateBorderRadius);
        document.getElementById('radiusTopRight').addEventListener('input', updateBorderRadius);
        document.getElementById('radiusBottomRight').addEventListener('input', updateBorderRadius);
        document.getElementById('radiusBottomLeft').addEventListener('input', updateBorderRadius);
        document.getElementById('radiusBgColor').addEventListener('input', updateBorderRadius);
        updateBorderRadius();
    }
    
    // Background Pattern Generator
    if (document.getElementById('patternType')) {
        document.getElementById('patternType').addEventListener('change', updateBackground);
        document.getElementById('patternSize').addEventListener('input', updateBackground);
        document.getElementById('patternColor').addEventListener('input', updateBackground);
        document.getElementById('patternBgColor').addEventListener('input', updateBackground);
        updateBackground();
    }
    
    // Glassmorphism Generator
    if (document.getElementById('glassBlur')) {
        document.getElementById('glassBlur').addEventListener('input', updateGlassmorphism);
        document.getElementById('glassOpacity').addEventListener('input', updateGlassmorphism);
        document.getElementById('glassBorderOpacity').addEventListener('input', updateGlassmorphism);
        document.getElementById('glassColor').addEventListener('input', updateGlassmorphism);
        document.getElementById('glassRadius').addEventListener('input', updateGlassmorphism);
        updateGlassmorphism();
    }
});
