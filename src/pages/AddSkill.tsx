import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AddSkill() {
  return (
    <div className="p-6">
      <Link to="/skills" className="flex items-center gap-2 text-primary mb-6">
        <ArrowLeft size={20} /> Back to Skills
      </Link>
      <h1 className="text-2xl font-bold mb-4">Add New Skill</h1>
      <p className="text-slate-400">Configure a new skill for your Mark Brain.</p>
    </div>
  );
}
