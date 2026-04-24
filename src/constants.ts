/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Scale, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  CheckCircle2, 
  Search, 
  ShieldCheck, 
  Gavel, 
  Briefcase, 
  FileText, 
  Users,
  Menu,
  X
} from 'lucide-react';

export const PRACTICE_AREAS = [
  {
    id: 'civil',
    title: 'Αστικό Δίκαιο',
    description: 'Ολοκληρωμένη υποστήριξη σε υποθέσεις οικογενειακού, κληρονομικού και εμπραγμάτου δικαίου.',
    icon: Users,
    size: 'large'
  },
  {
    id: 'criminal',
    title: 'Ποινικό Δίκαιο',
    description: 'Δυναμική υπεράσπιση και πλήρης νομική κάλυψη σε κάθε στάδιο της ποινικής διαδικασίας.',
    icon: Gavel,
    size: 'small'
  },
  {
    id: 'commercial',
    title: 'Εμπορικό Δίκαιο',
    description: 'Συμβουλευτική επιχειρήσεων, συμβάσεις και επίλυση εμπορικών διαφορών με στρατηγική.',
    icon: Briefcase,
    size: 'small'
  },
  {
    id: 'real-estate',
    title: 'Ακίνητα & Κτηματολόγιο',
    description: 'Έλεγχος τίτλων, μεταβιβάσεις και διεκπεραίωση υποθέσεων κτηματολογίου με ακρίβεια.',
    icon: MapPin,
    size: 'medium'
  },
  {
    id: 'contracts',
    title: 'Συμβάσεις',
    description: 'Σύνταξη και έλεγχος σύνθετων νομικών κειμένων για τη διασφάλιση των συμφερόντων σας.',
    icon: FileText,
    size: 'medium'
  }
];

export const TESTIMONIALS = [
  {
    name: "Ιωάννης Π.",
    text: "Τρομερά αξιόλογη δικηγόρος. Βρήκε λύση σε ένα πολύ σύνθετο πρόβλημα που μας ταλαιπωρούσε χρόνια.",
    rating: 5
  },
  {
    name: "Μαρία Κ.",
    text: "Γρήγορη στη δουλειά της και πραγματική γνώστης του αντικειμένου. Την συστήνω ανεπιφύλακτα.",
    rating: 5
  },
  {
    name: "Νίκος Α.",
    text: "Επαγγελματισμός και άμεση ανταπόκριση. Μια δικηγόρος που μιλάει με αποτελέσματα.",
    rating: 5
  }
];
