import { StyleSheet } from "react-native";

import sharedStyles from '../Styles';

export default StyleSheet.create({
    container: {
        ...sharedStyles.container,
        paddingTop: '15%'
    },
    closeButton: {
        position: 'absolute',
        top: 50,
        right: 15,
        width: 45,
        height: 45,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 999,
    },
    closeText: {
        ...sharedStyles.textBold
    },
    webview: {
        ...sharedStyles.container
    },
});