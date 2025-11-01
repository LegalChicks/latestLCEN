import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface EggForecast {
  day: string;
  predictedYield: number;
}

export interface AnalyticsData {
  eggYieldForecast: EggForecast[];
  feedEfficiencyScore: number;
  mortalityRisk: {
    level: 'Low' | 'Medium' | 'High';
    reason: string;
  };
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  
  // Mock data generation
  private generateAnalyticsData(): AnalyticsData {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const forecast = days.map(day => ({
      day,
      predictedYield: Math.floor(Math.random() * (135 - 110 + 1)) + 110, // Random yield between 110 and 135
    }));
    
    return {
      eggYieldForecast: forecast,
      feedEfficiencyScore: parseFloat((Math.random() * (95 - 80) + 80).toFixed(2)), // Random score between 80 and 95
      mortalityRisk: {
        level: 'Low',
        reason: 'Flock health metrics are stable. Weather conditions are optimal. No immediate concerns detected.'
      }
    };
  }

  getAnalytics() {
    // Simulate an API call with a delay
    return of(this.generateAnalyticsData()).pipe(delay(1000));
  }
}
