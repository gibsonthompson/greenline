import AccountControls from "@/components/admin/AccountControls";
import ReviewTemplateEditor from "@/components/admin/ReviewTemplateEditor";
import { getReviewTemplate } from "@/lib/notify";
import { reviewLink } from "@/data/site";

export const metadata = { title: "Settings" };
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const template = await getReviewTemplate();

  return (
    <div>
      <div className="gladmin-page-header">
        <div><h1>Settings</h1></div>
      </div>

      <div className="gladmin-settings-grid">
        <div className="gladmin-card" id="review-text">
          <div className="gladmin-card-header"><h2>Google Review Text</h2></div>
          <div className="gladmin-card-body padded">
            <p style={{ color: "var(--a-mute)", marginBottom: 16, maxWidth: "60ch" }}>
              What customers get when you tap Send Review Request on the Customers page.
            </p>
            <ReviewTemplateEditor initial={template} reviewUrl={reviewLink()} />
          </div>
        </div>

        <div className="gladmin-card">
          <div className="gladmin-card-header"><h2>Access</h2></div>
          <div className="gladmin-card-body padded">
            <p style={{ color: "var(--a-mute)", marginBottom: 16, maxWidth: "60ch" }}>
              Change the PIN used to reach this admin, or sign out on this device. Changing the PIN
              needs the current one. Five wrong sign-in attempts lock access for 15 minutes.
            </p>
            <AccountControls />
          </div>
        </div>
      </div>
    </div>
  );
}
