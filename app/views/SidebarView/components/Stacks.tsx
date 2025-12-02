import { memo } from 'react';

import { useTheme } from '../../../theme';
import * as List from '../../../containers/List';
import { sidebarNavigate } from '../methods/sidebarNavigate';
import { useAppSelector } from '../../../lib/hooks/useAppSelector';

const Stacks = ({ currentScreen }: { currentScreen: string | null }) => {
	'use memo';

	const { colors } = useTheme();
	const isMasterDetail = useAppSelector(state => state.app.isMasterDetail);

	if (isMasterDetail) {
		return null;
	}

	return (
		<>
			<List.Item
				title={'Chats'}
				left={() => <List.Icon name='message' />}
				onPress={() => sidebarNavigate('ChatsStackNavigator')}
				backgroundColor={currentScreen === 'ChatsStackNavigator' ? colors.strokeLight : undefined}
				testID='sidebar-chats'
			/>
			<List.Separator />
			<List.Item
				title={'Profile'}
				left={() => <List.Icon name='user' />}
				onPress={() => sidebarNavigate('ProfileStackNavigator')}
				backgroundColor={currentScreen === 'ProfileStackNavigator' ? colors.strokeLight : undefined}
				testID='sidebar-profile'
			/>
			<List.Separator />
			<List.Item
				title={'Accessibility_and_Appearance'}
				left={() => <List.Icon name='accessibility' />}
				onPress={() => sidebarNavigate('AccessibilityStackNavigator')}
				backgroundColor={currentScreen === 'AccessibilityStackNavigator' ? colors.strokeLight : undefined}
				testID='sidebar-accessibility'
			/>
			<List.Separator />
			<List.Item
				title={'Settings'}
				left={() => <List.Icon name='administration' />}
				onPress={() => sidebarNavigate('SettingsStackNavigator')}
				backgroundColor={currentScreen === 'SettingsStackNavigator' ? colors.strokeLight : undefined}
				testID='sidebar-settings'
			/>
			<List.Item
				title={'Feeds'}
				left={() => <List.Icon name='federation' />}
				onPress={() => sidebarNavigate('FeedsWebView')}
				backgroundColor={currentScreen === 'SettingsStackNavigator' ? colors.strokeLight : undefined}
				testID='sidebar-feeds'
			/>
			<List.Item
				title={'Term_Of_Services'}
				left={() => <List.Icon name='share' />}
				onPress={() => sidebarNavigate('TermsWebView')}
				backgroundColor={currentScreen === 'SettingsStackNavigator' ? colors.strokeLight : undefined}
				testID='sidebar-term-of-services'
			/>
			<List.Separator />
		</>
	);
};
export default memo(Stacks);
