import ChallengeOverlay from './ChallengeOverlay';
import MoodOverlay from './MoodOverlay';
import EmotionMapOverlay from './EmotionMapOverlay';
import PlantationOverlay from './PlantationOverlay';
import LeaderboardOverlay from './LeaderboardOverlay';
import AllLogsOverlay from './AllLogsOverlay';
import EventOverlay from './EventOverlay';
import RegOverlay from './RegOverlay';
import ExerciseOverlay from './ExerciseOverlay';
import CreateGoalOverlay from './CreateGoalOverlay';
import BgSettingsOverlay from './BgSettingsOverlay';
import EditProfileOverlay from './EditProfileOverlay';
import NotificationsOverlay from './NotificationsOverlay';
import PrivacyOverlay from './PrivacyOverlay';
import MentalHealthOverlay from './MentalHealthOverlay';

export default function Overlays() {
  return (
    <>
      <ChallengeOverlay />
      <MoodOverlay />
      <EmotionMapOverlay />
      <PlantationOverlay />
      <LeaderboardOverlay />
      <AllLogsOverlay />
      <EventOverlay />
      <RegOverlay />
      <ExerciseOverlay />
      <CreateGoalOverlay />
      <BgSettingsOverlay />
      <EditProfileOverlay />
      <NotificationsOverlay />
      <PrivacyOverlay />
      <MentalHealthOverlay />
    </>
  );
}
