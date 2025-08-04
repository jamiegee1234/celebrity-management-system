import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Crisis, Celebrity } from "@shared/schema";

interface CrisisModalProps {
  crisisId: string;
  onClose: () => void;
}

interface ResponseOption {
  id: string;
  title: string;
  description: string;
  successRate: number;
  cost: number;
  reputationImpact: number;
  industryImpact: number;
  timeline: string;
}

const responseOptions: ResponseOption[] = [
  {
    id: 'public_apology',
    title: 'Public Apology',
    description: 'Issue a carefully crafted public apology addressing the concerns while maintaining professional image.',
    successRate: 85,
    cost: 50000,
    reputationImpact: 15,
    industryImpact: 5,
    timeline: '24 hours'
  },
  {
    id: 'defensive',
    title: 'Defensive Strategy',
    description: 'Double down on the original statement with supporting evidence and industry backing.',
    successRate: 60,
    cost: 25000,
    reputationImpact: -5,
    industryImpact: 10,
    timeline: '48 hours'
  },
  {
    id: 'silence',
    title: 'Strategic Silence',
    description: 'Remain silent and let the controversy fade naturally over time.',
    successRate: 40,
    cost: 0,
    reputationImpact: -10,
    industryImpact: 0,
    timeline: '1 week'
  }
];

export default function CrisisModal({ crisisId, onClose }: CrisisModalProps) {
  const [selectedResponse, setSelectedResponse] = useState<string>('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: crises = [] } = useQuery<Crisis[]>({
    queryKey: ["/api/crises"],
  });

  const { data: celebrities = [] } = useQuery<Celebrity[]>({
    queryKey: ["/api/celebrities"],
  });

  const crisis = crises.find(c => c.id === crisisId);
  const celebrity = crisis ? celebrities.find(c => c.id === crisis.celebrityId) : null;

  const resolveCrisisMutation = useMutation({
    mutationFn: async (data: { responseStrategy: string; cost: number }) => {
      return apiRequest('PATCH', `/api/crises/${crisisId}/resolve`, data);
    },
    onSuccess: () => {
      toast({
        title: "Crisis Resolved",
        description: "Your response strategy has been implemented successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/crises"] });
      queryClient.invalidateQueries({ queryKey: ["/api/celebrities"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to resolve crisis. Please try again.",
        variant: "destructive",
      });
      console.error("Error resolving crisis:", error);
    },
  });

  const handleResponseSelection = (responseId: string) => {
    setSelectedResponse(responseId);
  };

  const handleExecuteResponse = () => {
    if (!selectedResponse) {
      toast({
        title: "No Response Selected",
        description: "Please select a response strategy before executing.",
        variant: "destructive",
      });
      return;
    }

    const option = responseOptions.find(o => o.id === selectedResponse);
    if (!option) return;

    resolveCrisisMutation.mutate({
      responseStrategy: selectedResponse,
      cost: option.cost,
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return 'bg-red-500';
      case 'high':
        return 'bg-danger';
      case 'medium':
        return 'bg-warning';
      default:
        return 'bg-gray-500';
    }
  };

  if (!crisis || !celebrity) {
    return null;
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-dark-100 border-danger/30">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-danger/10 rounded-lg">
                <AlertTriangle className="text-danger text-xl" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-white">Crisis Management</DialogTitle>
                <p className="text-sm text-gray-400">{celebrity.name} - {crisis.title}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Crisis Details */}
          <div className="bg-danger/5 border border-danger/20 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-white mb-2">Situation Overview</h3>
            <p className="text-gray-300 mb-4">{crisis.description}</p>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <Badge className={getSeverityColor(crisis.severity)}>
                  {crisis.severity}
                </Badge>
                <div className="text-xs text-gray-400 mt-1">Severity Level</div>
              </div>
              <div className="text-center">
                <div className="text-warning font-bold text-lg">{crisis.mediaAttention}%</div>
                <div className="text-xs text-gray-400">Media Attention</div>
              </div>
              <div className="text-center">
                <div className="text-danger font-bold text-lg">
                  {crisis.responseDeadline 
                    ? Math.ceil((new Date(crisis.responseDeadline).getTime() - Date.now()) / (1000 * 60 * 60)) + 'h'
                    : '24h'
                  }
                </div>
                <div className="text-xs text-gray-400">Response Window</div>
              </div>
            </div>
          </div>

          {/* Response Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Response Strategy</h3>
            
            <div className="space-y-3">
              {responseOptions.map((option) => (
                <div
                  key={option.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedResponse === option.id
                      ? "border-primary/50 bg-primary/5"
                      : "border-gray-600 hover:border-gray-500"
                  }`}
                  onClick={() => handleResponseSelection(option.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-white">{option.title}</h4>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        className={
                          option.successRate >= 80 ? "bg-success/10 text-success" :
                          option.successRate >= 60 ? "bg-warning/10 text-warning" :
                          "bg-gray-600 text-gray-300"
                        }
                      >
                        {option.successRate}% Success Rate
                      </Badge>
                      <span className="text-warning">£{(option.cost / 1000)}K</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 mb-3">{option.description}</p>
                  
                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-gray-400">Reputation Impact:</span>
                      <span className={`ml-1 ${option.reputationImpact > 0 ? 'text-success' : 'text-danger'}`}>
                        {option.reputationImpact > 0 ? '+' : ''}{option.reputationImpact}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Industry Relations:</span>
                      <span className={`ml-1 ${option.industryImpact > 0 ? 'text-success' : option.industryImpact < 0 ? 'text-danger' : 'text-gray-400'}`}>
                        {option.industryImpact > 0 ? '+' : ''}{option.industryImpact}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Timeline:</span>
                      <span className="text-gray-300 ml-1">{option.timeline}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-700">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleExecuteResponse}
              disabled={!selectedResponse || resolveCrisisMutation.isPending}
              className="bg-danger hover:bg-red-600"
            >
              {resolveCrisisMutation.isPending ? "Executing..." : "Execute Response"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
} 