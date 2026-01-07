import { Header } from './components/Layout/Header';
import { TabNavigation } from './components/Layout/TabNavigation';
import { TimeConverterTab } from './components/TimeConverter/TimeConverterTab';
import { MeetingPlannerTab } from './components/MeetingPlanner/MeetingPlannerTab';
import { Tab } from './types';
import { useTabNavigation } from './hooks/useTabNavigations';

function App() {
  const { activeTab, setActiveTab } = useTabNavigation();

  return (
    <div className="min-h-screen border-1 border-[#c4c4c4] dark:border-[#b0a3a3] transition-colors"> 
      <Header />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main>
        {activeTab === Tab.Converter ? <TimeConverterTab /> : <MeetingPlannerTab />}
      </main>
    </div>
  );
}

export default App;