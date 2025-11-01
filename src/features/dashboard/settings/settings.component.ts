import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// FIX: Extracted notification settings into an interface for type safety.
interface NotificationSettings {
  newMembers: boolean;
  weeklySummary: boolean;
  supplyUpdates: boolean;
}

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsComponent {
  // --- Signals for settings state ---
  
  // Preferences
  language = signal('en');

  // Appearance
  darkMode = signal(false);

  // Notifications
  notifications = signal<NotificationSettings>({
    newMembers: true,
    weeklySummary: false,
    supplyUpdates: true,
  });

  // Saving state
  isSaving = signal(false);
  successMessage = signal<string | null>(null);

  // --- Methods ---

  saveSettings() {
    this.isSaving.set(true);
    this.successMessage.set(null);

    // Mock API call to save settings
    console.log('Saving settings:', {
      language: this.language(),
      darkMode: this.darkMode(),
      notifications: this.notifications()
    });
    
    setTimeout(() => {
      this.isSaving.set(false);
      this.successMessage.set('Settings saved successfully!');
      // Hide success message after 3 seconds
      setTimeout(() => this.successMessage.set(null), 3000);
    }, 1500);
  }

  // --- Toggles ---
  
  toggleDarkMode() {
    this.darkMode.update(value => !value);
  }

  // FIX: Corrected the type of `key` to be a key of the notification settings object,
  // not the signal's prototype. This prevents runtime errors when toggling notifications.
  toggleNotification(key: keyof NotificationSettings) {
    this.notifications.update(current => ({
      ...current,
      [key]: !current[key]
    }));
  }
}