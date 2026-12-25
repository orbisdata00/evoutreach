export const FORMS ={
    site:{t:'Submit a location',s:'For landowners and property owners. We screen the site first and ask for consent before any partner matching.',
      f:[['name','Name / organisation','text'],['contact','Phone or email','text'],['addr','Location address or map pin link','text',1],
         ['type','Site type','sel',0,['Parking lot','Petrol / fuel station','Mall or retail','Hotel','Hospital','Industrial park','Depot / logistics','Residential community','Highway site','Other']],
         ['area','Approximate area / parking bays','text'],['hours','Access hours','text'],
         ['auth','Your authority to submit','sel',0,['Owner','Lessee','Authorised agent']],['photos','Photo links','text',1],
         ['consent','I consent to EVOutreach contacting me and screening this site.','chk',1]]},
    find:{t:'Find a location',s:'For operators and businesses looking for qualified charging sites.',
      f:[['geo','Target geography','text'],['role','Your role','sel',0,['Investor','CPO / charger operator','Business owner','Corporate']],
         ['use','Preferred use case','sel',0,['Depot','Destination','Highway','Residential','Not sure yet']],['chg','Charger type / capacity','text'],
         ['time','Timeline','text'],['contact','Name and phone or email','text']]},
    invest:{t:'Investment enquiry',s:'For investors and asset owners evaluating charging opportunities.',
      f:[['geo','Target geography','text'],['role','Your role','sel',0,['Investor','Asset owner','Family office','Other']],
         ['use','Preferred use case','sel',0,['Depot','Destination','Highway','Residential','Open']],['range','Investment range (optional)','text'],
         ['time','Timeline','text'],['contact','Name and phone or email','text']]},
    fleet:{t:'Fleet charging assessment',s:'For fleet and logistics operators planning depot, route or destination charging.',
      f:[['ft','Fleet type','sel',0,['2W','3W','Passenger','LCV / delivery','Bus','Truck','Mixed']],['n','Number of vehicles','text'],
         ['dep','Routes / depot locations','text',1],['km','Daily km per vehicle','text'],['dwell','Parking / dwell window','text'],
         ['win','Charging window','text'],['en','Current energy setup','text'],['contact','Name and phone or email','text']]},
    supply:{t:'OEM / CPO partner enquiry',s:'For charger manufacturers and charge point operators looking to expand.',
      f:[['co','Company','text'],['geo','Geography','text'],['ct','Charger types','text'],['cap','Capacity','text'],
         ['req','Target site requirements','text',1],['cov','Service coverage / operating footprint','text',1],['contact','Contact name and phone or email','text']]},
    deliver:{t:'Delivery partner registration',s:'For EPC, installation, electrical and energy service providers.',
      f:[['cat','Service category','sel',0,['EPC','Civil works','Electrical','Energy / solar','Operations & maintenance','Other']],['geo','States / cities','text'],
         ['lic','Licences / certifications','text'],['exp','Project experience','text',1],['cap','Capacity','text'],['ref','References','text'],['contact','Contact name and phone or email','text']]}
  }

// Privacy wording shown on every enquiry form. Not from the policy document: needs approval.
// Bump `version` whenever the wording changes; it is sent with each enquiry so the CRM records
// which wording the person saw.
export const FORM_NOTICES = {
  version: '2026-12-draft-1',
  privacy: 'We use the details you give here to respond to your enquiry and, where relevant, to assess the opportunity you describe. Please do not include passwords, card details or government ID numbers. For more, see our',
  marketing: 'Optional: I would like to receive occasional updates about EVOutreach services and EV infrastructure opportunities. I can opt out at any time.',
  // Property / site submission forms only.
  shareNotice: 'If your site looks suitable, we may share the site details from this form (location, site type, area, access hours and photo links) and your name and contact details with prospective partners: charge point operators, investors, charger manufacturers and EPC or installation contractors. We share them only so those partners can assess the site for EV charging, and only the details they need for that. We will not share them with partners unless you tick the box below.',
  share: 'Optional: I permit EVOutreach to share these site details and my contact details with prospective partners for this purpose.',
}

// Forms that submit a property or site and so need the partner-sharing notice and permission.
export const SITE_SUBMISSION_FORMS = ['site']
