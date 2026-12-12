import { PageLoader } from '../../../components/ui/Loading';

export default function LoadingState() {
  return <PageLoader fullScreen prompt="Loading results…" background="var(--bg)" />;
}
