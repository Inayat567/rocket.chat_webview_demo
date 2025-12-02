import { View, Text } from 'react-native';
import React from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import styles from './styles';
import WebView from 'react-native-webview';
import Button from '../../containers/Button';

type WebViewRouteParams = {
    WebView: {
        url: string;
    };
};

const CustomWebView = () => {
    const navigation = useNavigation();
    const route = useRoute<RouteProp<WebViewRouteParams, 'WebView'>>();
    const { url } = route.params;

    return (
        <View style={styles.container}>
            <WebView
                source={{ uri: url }}
                style={styles.webview}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                cacheEnabled={true}
                startInLoadingState={true}
                originWhitelist={['*']}
                allowsBackForwardNavigationGestures={true}
                sharedCookiesEnabled={true}
                allowsInlineMediaPlayback={true}
                mediaPlaybackRequiresUserAction={false}
                userAgent="Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1"
                onError={(syntheticEvent) => {
                    const { nativeEvent } = syntheticEvent;
                    console.warn('WebView error: ', nativeEvent);
                }}
                onHttpError={(syntheticEvent) => {
                    const { nativeEvent } = syntheticEvent;
                    console.warn('HTTP error: ', nativeEvent.statusCode);
                }}
                renderError={() => <Text>Failed to load</Text>}
            />

            <Button 
                title='✕' 
                style={styles.closeButton} 
                onPress={() => navigation.goBack()} 
                styleText={styles.closeText}
                testID='close-webview' 
            />
        </View>
    );
};

export default CustomWebView;