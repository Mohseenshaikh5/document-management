import { useState } from 'react';
import {
  Card,
  CardHeader,
  ListItemText,
  List,
  ListItem,
  Divider,
  Switch,
  ListItemAvatar,
  Avatar,
  styled,
  Typography,
  Box
} from '@mui/material';
import GavelTwoToneIcon from '@mui/icons-material/GavelTwoTone';
import TimerTwoToneIcon from '@mui/icons-material/TimerTwoTone';
import VerifiedUserTwoToneIcon from '@mui/icons-material/VerifiedUserTwoTone';
import Text from 'src/components/Text'; // Assuming this is your custom text component
import { useTranslation} from 'react-i18next';


const AvatarWrapperError = styled(Avatar)(
  ({ theme }) => `
      background-color: ${theme.colors.error.lighter};
      color:  ${theme.colors.error.main};
`
);

const AvatarWrapperSuccess = styled(Avatar)(
  ({ theme }) => `
      background-color: ${theme.colors.success.lighter};
      color:  ${theme.colors.success.main};
`
);

const AvatarWrapperWarning = styled(Avatar)(
  ({ theme }) => `
      background-color: ${theme.colors.warning.lighter};
      color:  ${theme.colors.warning.main};
`
);

function CaseApprovals() {
  // Managing which cases are "Active" via switch state
  const [activeCases, setActiveCases] = useState(['case_01', 'lawyer_01']);
  const { t } = useTranslation();

  const handleToggle = (value: string) => () => {
    const currentIndex = activeCases.indexOf(value);
    const newActive = [...activeCases];

    if (currentIndex === -1) {
      newActive.push(value);
    } else {
      newActive.splice(currentIndex, 1);
    }

    setActiveCases(newActive);
  };

  return (
    <Card>
      <CardHeader 
        title={t("Active Cases & Pending Approvals")}
        subheader={t("Manage lawyer verifications and case statuses")}
      />
      <Divider />
      <List disablePadding>
        
        {/* Pending Lawyer Approval */}
        <ListItem sx={{ py: 2 }}>
          <ListItemAvatar>
            <AvatarWrapperWarning>
              <VerifiedUserTwoToneIcon />
            </AvatarWrapperWarning>
          </ListItemAvatar>
          <ListItemText
            primary={<Text color="black">Lawyer: Jane Doe</Text>}
            primaryTypographyProps={{
              variant: 'body1',
              fontWeight: 'bold',
              gutterBottom: true,
              noWrap: true
            }}
            secondary={<Text color="warning">Pending Verification</Text>}
            secondaryTypographyProps={{ variant: 'body2', noWrap: true }}
          />
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="caption" sx={{ mr: 1, color: 'text.secondary' }}>
              Approve
            </Typography>
            <Switch
              edge="end"
              color="primary"
              onChange={handleToggle('lawyer_01')}
              checked={activeCases.indexOf('lawyer_01') !== -1}
            />
          </Box>
        </ListItem>
        <Divider />

        {/* High Priority Active Case */}
        <ListItem sx={{ py: 2 }}>
          <ListItemAvatar>
            <AvatarWrapperSuccess>
              <GavelTwoToneIcon />
            </AvatarWrapperSuccess>
          </ListItemAvatar>
          <ListItemText
            primary={<Text color="black">Case #4402 - Corporate Dispute</Text>}
            primaryTypographyProps={{
              variant: 'body1',
              fontWeight: 'bold',
              gutterBottom: true,
              noWrap: true
            }}
            secondary={<Text color="success">Active / Ongoing</Text>}
            secondaryTypographyProps={{ variant: 'body2', noWrap: true }}
          />
          <Switch
            edge="end"
            color="primary"
            onChange={handleToggle('case_01')}
            checked={activeCases.indexOf('case_01') !== -1}
          />
        </ListItem>
        <Divider />
               <ListItem sx={{ py: 2 }}>
          <ListItemAvatar>
            <AvatarWrapperSuccess>
              <GavelTwoToneIcon />
            </AvatarWrapperSuccess>
          </ListItemAvatar>
          <ListItemText
            primary={<Text color="black">Case #4402 - Corporate Dispute</Text>}
            primaryTypographyProps={{
              variant: 'body1',
              fontWeight: 'bold',
              gutterBottom: true,
              noWrap: true
            }}
            secondary={<Text color="success">Active / Ongoing</Text>}
            secondaryTypographyProps={{ variant: 'body2', noWrap: true }}
          />
          <Switch
            edge="end"
            color="primary"
            onChange={handleToggle('case_01')}
            checked={activeCases.indexOf('case_01') !== -1}
          />
        </ListItem>
        <Divider />

        {/* New Case Request */}
        <ListItem sx={{ py: 2 }}>
          <ListItemAvatar>
            <AvatarWrapperError>
              <TimerTwoToneIcon />
            </AvatarWrapperError>
          </ListItemAvatar>
          <ListItemText
            primary={<Text color="black">Case #4405 - Divorce Filing</Text>}
            primaryTypographyProps={{
              variant: 'body1',
              fontWeight: 'bold',
              gutterBottom: true,
              noWrap: true
            }}
            secondary={<Text color="error">Awaiting Assignment</Text>}
            secondaryTypographyProps={{ variant: 'body2', noWrap: true }}
          />
          <Switch
            edge="end"
            color="primary"
            onChange={handleToggle('case_02')}
            checked={activeCases.indexOf('case_02') !== -1}
          />
        </ListItem>
      </List>
    </Card>
  );
}

export default CaseApprovals;