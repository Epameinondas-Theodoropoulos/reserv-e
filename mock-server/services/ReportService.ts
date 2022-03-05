
export class ReportService {

    static leadTimeOfProcessingPresentations(): any {
        return {
            LeadTimeOfProcessingPresentationsResult: [
                {
                    Country: 'AT',
                    CustomsOffice: 'AT000001',
                    LeadTimeOfProcessingPresentations: '01:12:34:23'
                },
                {
                    Country: 'AT',
                    CustomsOffice: 'AT000002',
                    LeadTimeOfProcessingPresentations: '02:15:35:23'
                },
                {
                    Country: 'AT',
                    CustomsOffice: 'AT000003',
                    LeadTimeOfProcessingPresentations: '03:18:36:23'
                }
            ],
            TotalResults: '09:34:34:12'
        };
    }

    static getLAnguage(lang: string) {
        if(lang === 'el') {
            return {
                "HOME": {
                    "title": "Αλλαγή σε Αγγλικά"
                }
            }
        } else if(lang === 'en') {
            return {
                "HOME": {
                    "title": "Change to Greek"
                }
            }
        }
    }
}
