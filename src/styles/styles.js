import { color } from "framer-motion";
import styled from "styled-components";
import isPropValid from '@emotion/is-prop-valid';

// colors
const colors = {
    black: {
        100: "#f0f0f0", // Lightest shade
        200: "#d9d9d9",
        300: "#b3b3b3",
        400: "#8c8c8c",
        500: "#4f4f4f", // Default shade
        600: "#333333",
        700: "#1a1a1a",
        800: "#0d0d0d",
        900: "#000000", // Darkest shade
    },
    red: {
        100: "#ffe6e6", // Lightest shade
        200: "#ffcccc",
        300: "#ff9999",
        400: "#ff6666",
        500: "#ff3f3f", // Default shade
        600: "#e60000",
        700: "#cc0000",
        800: "#b30000",
        900: "#800000", // Darkest shade
    },
    green: {
        100: "#e6f4ea", // Lightest shade
        200: "#b3d9b9",
        300: "#80b3a3",
        400: "#4d8c7c",
        500: "#4caf50", // Default shade
        600: "#43a047",
        700: "#388e3c",
        800: "#2c6b2f",
        900: "#1b5e20", // Darkest shade
    },
    blue: {
        100: "#e6f0ff", // Lightest shade
        200: "#b3d9ff",
        300: "#80c0ff",
        400: "#4da3ff",
        500: "#0070f3", // Default shade
        600: "#0056d2",
        700: "#0042a3",
        800: "#003080",
        900: "#001f3f", // Darkest shade
    },
    yellow: {
        100: "#fffde7", // Lightest shade
        200: "#fff9c4",
        300: "#fff59d",
        400: "#fff176",
        500: "#ffeb3b", // Default shade
        600: "#fdd835",
        700: "#fbc02d",
        800: "#f9a825",
        900: "#f57f17", // Darkest shade
    },
    white: {
        100: "#ffffff", // White color
    },
    gray: {
        100: "#f5f5f5", // Lightest shade
        200: "#e0e0e0",
        300: "#bdbdbd",
        400: "#9e9e9e",
        500: "#757575", // Default shade
        600: "#616161",
        700: "#424242",
        800: "#212121",
        900: "#000000", // Darkest shade
    },

    special: {
        primary: "#028391",
        secondary: "#FF9F66",
        success: "#9BEC00",
        warning: "#FFA500",
        danger: "#E4003A",
        info: "#73BBC9",
    },
    pastelColors: {
        primary1: "#FFB6C1", // Light Pink
        primary2: "#FFDAB9", // Peach Puff
        primary3: "#FFB347", // Pastel Orange
        primary4: "#FF6F61", // Soft Coral
        primary5: "#FFD1DC", // Pastel Pink
        secondary1: "#B0E0E6", // Powder Blue
        secondary2: "#ADD8E6", // Light Blue
        secondary3: "#A2D5C6", // Soft Mint
        secondary4: "#C8E6C9", // Pastel Green
        secondary5: "#F4C2C2", // Baby Pink
        success1: "#98FB98", // Pale Green
        success2: "#77DD77", // Pastel Green
        success3: "#C9E4C5", // Tea Green
        success4: "#B0E57C", // Inchworm
        success5: "#C5E1A5", // Light Green
        warning1: "#FFE4B5", // Moccasin
        warning2: "#FFD580", // Pastel Orange
        warning3: "#FFD700", // Gold
        warning4: "#FFDEAD", // Navajo White
        warning5: "#FFC87C", // Topaz
        danger1: "#E6A0A8", // Pastel Red
        danger2: "#FF6961", // Light Coral
        danger3: "#F08080", // Light Salmon
        danger4: "#FF7F7F", // Salmon Pink
        danger5: "#FFA07A", // Light Salmon
        info1: "#AEC6CF", // Cool Blue
        info2: "#B39EB5", // Pastel Purple
        info3: "#779ECB", // Light Steel Blue
        info4: "#C5CBE1", // Light Periwinkle
        info5: "#C1C8E4", // Lavender Blue
    },
    dark: {
        darkGreen: "#004d00", // Dark Green
        darkBlue: "#003366", // Dark Blue
        darkRed: "#660000", // Dark Red
        darkPurple: "#3c003c", // Dark Purple
        darkTeal: "#004d4d", // Dark Teal
        darkGray: "#333333", // Dark Gray
        darkBrown: "#3b2a1a", // Dark Brown
        darkOrange: "#cc5500", // Dark Orange
        darkCyan: "#004d4d", // Dark Cyan
        darkMagenta: "#4d004d", // Dark Magenta
    },
};

// paddings
const paddings = {
    small: "5px 10px",
    medium: "10px 20px",
    large: "20px",
    xlarge: "40px",
};

// logostyle
const logostyle = {
    height: "45px",
    width:"350px"
};

// text styles

const textStyles = {
    productDetailsTitle: {
        fontSize: "24px",
        fontWeight: "bold",
        lineHeight: "1.5",
        marginBottom: "10px",
        color: colors.black[500],
    },
    headingStyles: {
        fontSize: "20px",
        fontWeight: "bold",
        lineHeight: "1.5",
        marginBottom: "10px",
        color: colors.black[500],
    },
    cardHeadings: {
        fontSize: "18px",
        fontWeight: "600",
    },
    subHeadingStyles: {
        fontSize: "18px",
        fontWeight: "bold",
        color: colors.black[500],
        lineHeight: "1.5",
        marginBottom: "10px",
    },
    paragraphStyles: {
        fontSize: "14px",
        lineHeight: "1.5",
        color: colors.black[500],
    },
    homeParagraphStyle: {
        fontSize: "18px",
        lineHeight: "1.5",
        marginBottom: "20px",
        color: colors.black[500],
    },

    buttonStyles: {
        fontSize: "12px",
        padding: "10px 40px",
        borderRadius: "5px",
        cursor: "pointer",
    },
    gradientButtonStyle: {
        color: "#fff",
        background: "rgb(8,113,184)",
        background:
            "linear-gradient(90deg, rgba(8,113,184,0.9052871148459384) 40%, rgba(86,61,145,1) 97%)",
    },
    font: {
        small: "12px",
        medium: "14px",
        large: "20px",
        xlarge: "24px",
        xxlarge: "32px",
    },
    fontweight: {
        normal: "400",
        bold: "700",
    },
};

// radius

const radius = {
    small: "5px",
    medium: "10px",
    large: "20px",
};

// shadows
const shadows = {
    primary: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
    secondary: "rgba(0, 0, 0, 0.06) 0px 2px 4px 0px inset",
    tertiary: " rgba(17, 17, 26, 0.1) 0px 1px 0px;",
};

// styled components global
const FlexContainer = styled.div.withConfig({
    shouldForwardProp: (prop) =>
        // Only forward valid props and filter out the ones used for styling
        isPropValid(prop) &&
        ![
            "fldir",
            "jc",
            "ai",
            "gap",
            "p",
            "m",
            "width",
            "height",
            "bgc",
            "color",
            "border",
            "br",
            "shadow",
            "transition",
            "zIndex",
            "overflow",
            "position",
            "top",
        ].includes(prop),
})`
  display: flex;
  flex-direction: ${({ fldir = "row" }) => fldir};
  justify-content: ${({ jc = "flex-start" }) => jc};
  align-items: ${({ ai = "stretch" }) => ai};
  gap: ${({ gap = "0" }) => gap};
  padding: ${({ p = "0" }) => p};
  margin: ${({ m = "0" }) => m};
  width: ${({ width = "100%" }) => width};
  max-width: ${({ maxWidth = "100%" }) => maxWidth};
  height: ${({ height = "auto" }) => height};
  background-color: ${({ bgc = "transparent" }) => bgc};
  color: ${({ color = "inherit" }) => color};
  border: ${({ border = "none" }) => border};
  border-radius: ${({ br = "0" }) => br};
  box-shadow: ${({ shadow = "none" }) => shadow};
  transition: ${({ transition = "none" }) => transition};
  z-index: ${({ zIndex = "auto" }) => zIndex};
  overflow: ${({ overflow = "visible" }) => overflow};
  position: ${({ position = "static" }) => position};
  top: ${({ top = "auto" }) => top};

  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #b3d9ff;
  }

  ::-webkit-scrollbar-thumb:hover {
    background-color: #3182ce;
  }
`;

const StyledButton = styled.button`
  display: flex;
  align-items: center;
  width: ${({ width = "100%" }) => width};
  justify-content: center;
  gap: 10px;
  background-color: ${(props) => props.bg};
  color: ${(props) => props.color};
  font-size: ${(props) => props.fontSize};
  padding: ${(props) => props.padding};
  border: none;
  border-radius: ${(props) => props.borderRadius};
  cursor: pointer;
  transition: background-color 0.3s ease;
  &:hover {
    background-color: ${(props) => props.hoverbg};
  }
  &:active {
    background-color: ${(props) => props.activeBg};
  }
  &:focus {
    outline: none;
  }
  &:disabled {
    background-color: ${(props) => props.disabledBg};
    cursor: not-allowed;
  }
`;
// styled object
const iconDefaultStyle = {
    fontSize: "22px",
    cursor: "pointer",
};

const cardIcons = {
    fontSize: "18px",
    color: colors.gray[500],
};
const headerIconsStyle = {
    fontSize: "30px",
    cursor: "pointer",
    color: colors.black[500],
};

const styles = {
    styledElements: {
        FlexContainer,
        StyledButton,
    },
    iconStyle: {
        iconDefaultStyle,
        headerIconsStyle,
        cardIcons,
    },
    colors,
    paddings,
    logostyle,
    textStyles,
    radius,
    shadows,
};



export default styles;
