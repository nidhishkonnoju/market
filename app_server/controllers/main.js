const dashboard=(req,res)=>{
    res.render('dashboard',{title:'Dashboard'});
};
const campaign=(req,res)=>{
    res.render('campaign', { title: 'Campaign' });
};
const analytics=(req,res)=>{
    res.render('analytics',{title: 'Analytics'});
};
const settings=(req,res)=>{
    res.render('settings',{title:'Settings'});
};

module.exports={
    dashboard,
    campaign,
    analytics,
    settings
};